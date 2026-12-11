# ============================================================
#  sonde_vlayout.ps1 - v1.1 - 12/12/2026 (fix Select-Object -Object invalide)
#  Test du correctif suggere par le mainteneur UE4SS dans le
#  ticket #1391 : installer les fichiers de layout officiels
#  de la config Dawnwalker (VTableLayout.ini +
#  MemberVariableLayout.ini), puis faire tourner la sonde
#  LoadMap pour voir si le dispatch est repare.
#
#  Ce que fait ce script, dans l'ordre :
#   1. Verifie le terrain (jeu ferme, signatures presentes).
#   2. Telecharge les 2 fichiers de layout officiels depuis
#      le depot UE4SS-RE/RE-UE4SS si absents (RIEN n'est
#      ecrase s'ils existent deja).
#   3. Cree la sonde ZZ_ProbeLoadMap (hooks LoadMap pre/post +
#      BeginPlay, prints pas a pas) dans Mods, en plus de la
#      pile actuelle (57 mods, aucun autre hook LoadMap).
#   4. Lance le jeu (fenetre 180 s, jusqu'a 2 essais) et
#      surveille le log en direct.
#   5. Verdict :
#      DISPATCH_OK = prints "hook declenche" vus, jeu vivant :
#        le dispatch LoadMap est REPARE par les ini de layout.
#      CRASH = le jeu meurt avant les prints : pas repare
#        (preuve sauvegardee pour le ticket #1391).
#      INCONNU = la carte n'a pas ete chargee pendant la
#        fenetre (boot froid reste sur le splash) : relancer.
#   6. Supprime la sonde, sauvegarde preuves + bilan dans
#      mods_coupables\ZZ_ProbeLoadMap_vlayout.
#
#  Tout est reversible. Les 2 fichiers de layout restent
#  installes a la fin (fichiers officiels de ce build) ; pour
#  annuler, supprime VTableLayout.ini et MemberVariableLayout.ini
#  dans le dossier ue4ss.
# ============================================================

$ErrorActionPreference = "Continue"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ue4ss   = "D:\Games\The Blood of Dawnwalker (2026)\The Blood of Dawnwalker\Dawnwalker\Binaries\Win64\ue4ss"
$binDir  = "D:\Games\The Blood of Dawnwalker (2026)\The Blood of Dawnwalker\Dawnwalker\Binaries\Win64"
$mods    = Join-Path $ue4ss "Mods"
$crashes = "C:\Users\Shenn\AppData\Local\Dawnwalker\Saved\Crashes"
$logPath = Join-Path $ue4ss "UE4SS.log"
$preuves = Join-Path $ue4ss "mods_coupables\ZZ_ProbeLoadMap_vlayout"
$fenetre = 180
$baseRaw = "https://raw.githubusercontent.com/UE4SS-RE/RE-UE4SS/main/assets/CustomGameConfigs/TheBloodOfDawnwalker"

# ---------- PHASE 0 : verifications ----------
if (-not (Test-Path $mods)) {
    Write-Host "ERREUR : dossier Mods introuvable : $mods"
    exit 1
}
if (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue) {
    Write-Host "ERREUR : le jeu tourne deja. Ferme-le avant de lancer le test."
    exit 1
}
if (-not (Test-Path (Join-Path $ue4ss "UE4SS_Signatures\GUObjectHashTables.lua"))) {
    Write-Host "ERREUR : signatures absentes (UE4SS_Signatures\GUObjectHashTables.lua)."
    Write-Host "Sans elles le test n'aurait aucun sens (retour au crash HashTables connu)."
    exit 1
}

# ---------- PHASE 1 : fichiers de layout officiels ----------
foreach ($f in @("VTableLayout.ini", "MemberVariableLayout.ini")) {
    $cible = Join-Path $ue4ss $f
    if (Test-Path $cible) {
        Write-Host "LAYOUT : $f deja present, on le garde (rien n'est ecrase)."
    } else {
        Write-Host "LAYOUT : telechargement de $f depuis la config officielle Dawnwalker..."
        try {
            Invoke-WebRequest -Uri "$baseRaw/$f" -OutFile $cible -UseBasicParsing -ErrorAction Stop
            Write-Host "LAYOUT : $f installe dans $ue4ss"
        } catch {
            Write-Host "ERREUR : telechargement de $f impossible : $($_.Exception.Message)"
            Write-Host "Telecharge-le a la main : $baseRaw/$f"
            Write-Host "Puis place-le dans : $ue4ss"
            exit 1
        }
    }
}

# ---------- PHASE 2 : creation de la sonde ----------
$sondeDir = Join-Path $mods "ZZ_ProbeLoadMap"
if (Test-Path $sondeDir) { Remove-Item $sondeDir -Recurse -Force }
New-Item -ItemType Directory -Path (Join-Path $sondeDir "Scripts") -Force | Out-Null
$sondeLua = @'
-- ZZ_ProbeLoadMap : sonde v3.7, creee et supprimee par sonde_dispatch.ps1
local function P(msg) print("[PROBE] " .. msg) end
P("sonde demarree")
local okPre = pcall(RegisterLoadMapPreHook, function() P("LoadMap PRE hook declenche") end)
P("RegisterLoadMapPreHook retour = " .. tostring(okPre))
local okPost = pcall(RegisterLoadMapPostHook, function() P("LoadMap POST hook declenche") end)
P("RegisterLoadMapPostHook retour = " .. tostring(okPost))
local bpFait = false
local okBP = pcall(RegisterBeginPlayPostHook, function()
    if not bpFait then bpFait = true; P("BeginPlay post hook declenche") end
end)
P("RegisterBeginPlayPostHook retour = " .. tostring(okBP))
ExecuteInGameThread(function()
    P("ExecuteInGameThread declenche")
    local okF, obj = pcall(StaticFindObject, "/Script/Engine.Default__KismetSystemLibrary")
    P("StaticFindObject ok=" .. tostring(okF) .. " obj=" .. tostring(obj ~= nil))
    P("ExecuteInGameThread termine sans crash")
end)
P("ExecuteInGameThread programme, sonde chargee")
'@
Set-Content -Path (Join-Path $sondeDir "Scripts\main.lua") -Value $sondeLua -Encoding ASCII
Set-Content -Path (Join-Path $sondeDir "enabled.txt") -Value "" -Encoding ASCII
Write-Host "SONDE : ZZ_ProbeLoadMap creee dans Mods (seule a avoir des hooks LoadMap)."

$exe = Get-ChildItem $binDir -Filter "*.exe" -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -like "*Shipping*" } |
    Select-Object -First 1
if (-not $exe) {
    $exe = Get-ChildItem $binDir -Filter "*.exe" -ErrorAction SilentlyContinue |
        Sort-Object Length -Descending | Select-Object -First 1
}
if (-not $exe) {
    Write-Host "ERREUR : exe introuvable dans $binDir"
    exit 1
}
Write-Host "EXE : $($exe.FullName)"

New-Item -ItemType Directory -Path $preuves -Force | Out-Null

# ---------- PHASE 3 : essais (jusqu'a 2, fenetre 180 s chacun) ----------
$verdict = "INCONNU"
$essaisFaits = 0
$bilanLignes = @()
$bilanLignes += "=== TEST VTABLELAYOUT DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$bilanLignes += "Fichiers layout : VTableLayout.ini = $(Test-Path (Join-Path $ue4ss 'VTableLayout.ini')), MemberVariableLayout.ini = $(Test-Path (Join-Path $ue4ss 'MemberVariableLayout.ini'))"

for ($essai = 1; $essai -le 2 -and $verdict -eq "INCONNU"; $essai++) {
    $essaisFaits = $essai
    Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
    Write-Host ""
    Write-Host "--- ESSAI $essai : lancement du jeu, fenetre $fenetre s ---"
    $proc = Start-Process -FilePath $exe.FullName -PassThru
    if (-not $proc) {
        Write-Host "ERREUR : lancement du jeu impossible."
        exit 1
    }
    $debut = Get-Date
    $sortie = "FENETRE"
    $codeSortie = 0
    while ($true) {
        if ($proc.HasExited) { $sortie = "MORT"; $codeSortie = $proc.ExitCode; break }
        if (((Get-Date) - $debut).TotalSeconds -ge $fenetre) { $sortie = "FENETRE"; break }
        $raw = $null
        try { $raw = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
        if ($null -ne $raw -and $raw.Contains("LoadMap PRE hook declenche")) { $sortie = "PRINTS"; break }
        Start-Sleep -Seconds 2
    }
    if ($sortie -eq "PRINTS") {
        # laisser les prints POST et BeginPlay arriver dans le log avant de tuer
        Start-Sleep -Seconds 5
    }
    $rawFinal = $null
    try { $rawFinal = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
    $preVu  = ($null -ne $rawFinal -and $rawFinal.Contains("LoadMap PRE hook declenche"))
    $postVu = ($null -ne $rawFinal -and $rawFinal.Contains("LoadMap POST hook declenche"))
    $bpVu   = ($null -ne $rawFinal -and $rawFinal.Contains("BeginPlay post hook declenche"))

    if ($sortie -eq "PRINTS") {
        Write-Host "ESSAI $essai : PRINTS VUS (PRE=$preVu POST=$postVu BP=$bpVu), jeu vivant."
        Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
        $verdict = "DISPATCH_OK"
    } elseif ($sortie -eq "MORT") {
        Write-Host "ESSAI $essai : LE JEU EST MORT (code $codeSortie), prints PRE=$preVu POST=$postVu BP=$bpVu."
        $verdict = "CRASH"
        Write-Host "Attente 10 s : le rapporteur de crash finit d'ecrire le dump..."
        Start-Sleep -Seconds 10
        $uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-5) } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($uecc) {
            Copy-Item $uecc.FullName $preuves -Recurse -Force
            Write-Host "Preuve UECC copiee : $($uecc.Name)"
            $bilanLignes += "UECC de l'essai $essai : $($uecc.Name)"
        }
        Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    } else {
        Write-Host "ESSAI $essai : fenetre ecoulee, jeu vivant, aucun print (PRE=$preVu). La carte n'a pas ete chargee."
        Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
    }
    if ($null -ne $rawFinal) {
        Set-Content -Path (Join-Path $preuves "UE4SS_log_vlayout_essai$essai.log") -Value $rawFinal -Encoding UTF8
        $lignesCles = ($rawFinal -split "`n") | Where-Object { $_ -match "VTable|customized|Layout|\[PROBE\]" } | Select-Object -First 30
        $bilanLignes += "Essai $essai : sortie=$sortie code=$codeSortie PRE=$preVu POST=$postVu BP=$bpVu"
        $bilanLignes += $lignesCles
    } else {
        $bilanLignes += "Essai $essai : sortie=$sortie code=$codeSortie (log illisible)"
    }
    Start-Sleep -Seconds 2
}

# ---------- PHASE 4 : nettoyage + bilan ----------
Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Copy-Item (Join-Path $sondeDir "Scripts\main.lua") $preuves -Force
Copy-Item (Join-Path $sondeDir "enabled.txt") $preuves -Force
Remove-Item $sondeDir -Recurse -Force
Write-Host ""
Write-Host "SONDE : ZZ_ProbeLoadMap supprimee de Mods (pile intacte)."

$bilanLignes += "VERDICT : $verdict (essais : $essaisFaits)"
$bilanChemin = Join-Path $preuves "bilan_vlayout_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
Set-Content -Path $bilanChemin -Value $bilanLignes -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "VERDICT DU TEST VTABLELAYOUT : $verdict"
Write-Host "Essais : $essaisFaits"
Write-Host "Preuves : $preuves"
Write-Host "=================================================="
if ($verdict -eq "DISPATCH_OK") {
    Write-Host "Le dispatch LoadMap est REPARE par les fichiers de layout officiels."
    Write-Host "Prochaine etape : colle ce verdict a Vibe (le commentaire du ticket"
    Write-Host "#1391 pourra dire que le VTableLayout.ini officiel repare le dispatch)."
} elseif ($verdict -eq "CRASH") {
    Write-Host "Le crash persiste malgre les fichiers de layout : resultat negatif,"
    Write-Host "preuve sauvegardee. Le commentaire du ticket #1391 pourra dire que"
    Write-Host "le VTableLayout.ini officiel NE repare PAS le dispatch sur ce jeu."
} else {
    Write-Host "INCONNU : la carte n'a jamais ete chargee pendant les fenetres."
    Write-Host "Relance sonde_vlayout.bat (les boots varient), puis colle le verdict."
}
Write-Host ""
Write-Host "Bilan ecrit : $bilanChemin"
Write-Host "Les 2 fichiers de layout restent installes (officiels pour ce build)."
Write-Host "Pour les retirer : supprime VTableLayout.ini et MemberVariableLayout.ini dans :"
Write-Host "$ue4ss"
