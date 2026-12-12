# ============================================================
#  sonde_vlayout.ps1 - v1.2 - 12/12/2026 (mode manuel)
#  Test du correctif suggere par le mainteneur UE4SS dans le
#  ticket #1391 : installer les fichiers de layout officiels
#  de la config Dawnwalker (VTableLayout.ini +
#  MemberVariableLayout.ini), puis faire tourner la sonde
#  LoadMap pour voir si le dispatch est repare.
#
#  POURQUOI LE MODE MANUEL : les runs automatiques (v1.0/v1.1)
#  ont montre que le jeu atteint le menu principal sans jamais
#  charger de carte (le hook BeginPlay de la sonde s'etait
#  declenche : BP=True, mods actifs, jeu vivant au menu). Le
#  chargement du monde ne se produit QUE quand on clique
#  Continuer au menu. Le script ne peut pas cliquer a ta
#  place : c'est donc TOI qui lances le jeu et charges une
#  sauvegarde, le script surveille le log.
#
#  Ce que fait ce script, dans l'ordre :
#   1. Verifie le terrain (jeu ferme, signatures presentes).
#   2. Telecharge les 2 fichiers de layout officiels depuis
#      le depot UE4SS-RE/RE-UE4SS si absents (RIEN n'est
#      ecrase s'ils existent deja).
#   3. Cree la sonde ZZ_ProbeLoadMap (hooks LoadMap pre/post +
#      BeginPlay, prints pas a pas) dans Mods, en plus de la
#      pile actuelle (57 mods, aucun autre hook LoadMap).
#   4. MODE MANUEL : tu lances le jeu et charges une
#      sauvegarde, le script surveille le log (20 min max).
#   5. Verdict :
#      DISPATCH_OK = print "LoadMap PRE hook declenche" vu et
#        jeu vivant : le dispatch LoadMap est REPARE par les
#        ini de layout.
#      CRASH = le jeu meurt au chargement de la carte :
#        pas repare (preuve sauvegardee pour le ticket #1391).
#      INCONNU = pas de chargement de carte pendant la fenetre
#        (sauvegarde non chargee) : relancer et charger.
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
$crashes = "C:\Users\Shenn\AppData\Local\Dawnwalker\Saved\Crashes"
$mods    = Join-Path $ue4ss "Mods"
$logPath = Join-Path $ue4ss "UE4SS.log"
$preuves = Join-Path $ue4ss "mods_coupables\ZZ_ProbeLoadMap_vlayout"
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
-- ZZ_ProbeLoadMap : sonde v3.7, creee et supprimee par sonde_vlayout.ps1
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

New-Item -ItemType Directory -Path $preuves -Force | Out-Null

# ---------- PHASE 3 : MODE MANUEL (toi au clavier, le script surveille) ----------
$verdict = "INCONNU"
$bilanLignes = @()
$bilanLignes += "=== TEST VTABLELAYOUT MODE MANUEL DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$bilanLignes += "Fichiers layout : VTableLayout.ini = $(Test-Path (Join-Path $ue4ss 'VTableLayout.ini')), MemberVariableLayout.ini = $(Test-Path (Join-Path $ue4ss 'MemberVariableLayout.ini'))"

Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

Write-Host ""
Write-Host "=================================================="
Write-Host "MODE MANUEL : c'est TOI qui lances le jeu."
Write-Host " 1. Lance le jeu comme d'habitude (Steam ou icone)."
Write-Host " 2. Au menu principal, clique Continuer pour charger"
Write-Host "    ta partie (n'importe quelle sauvegarde)."
Write-Host " 3. NE ferme pas cette fenetre noire."
Write-Host " 4. NE ferme pas le jeu toi-meme : le script fermera"
Write-Host "    le jeu a la fin du test (ou le jeu plantera tout"
Write-Host "    seul si le bug est toujours la)."
Write-Host "Surveillance du log pendant 20 minutes au maximum."
Write-Host "=================================================="
Write-Host ""
Write-Host "En attente du lancement du jeu (jusqu'a 5 minutes)..."

$procVu = $false
$debutAttente = Get-Date
while (((Get-Date) - $debutAttente).TotalSeconds -lt 300) {
    if (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue) { $procVu = $true; break }
    Start-Sleep -Seconds 2
}

$sortie = "PAS_JEU"
$preVu = $false
$postVu = $false
$bpVu = $false
$rawFinal = $null

if ($procVu) {
    Write-Host "JEU DETECTE : surveillance du log en cours..."
    Write-Host "Charge ta sauvegarde quand le menu principal est pret."
    $t0 = Get-Date
    $logFrais = $false
    $sortie = "FENETRE"
    while ($true) {
        if (-not (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue)) { $sortie = "MORT"; break }
        if (((Get-Date) - $t0).TotalSeconds -ge 1200) { $sortie = "FENETRE"; break }
        $raw = $null
        try { $raw = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
        if ($null -ne $raw) {
            $item = Get-Item $logPath -ErrorAction SilentlyContinue
            if ($item -and $item.LastWriteTime -gt $t0) { $logFrais = $true }
            if ($logFrais -and $raw.Contains("LoadMap PRE hook declenche")) {
                $sortie = "PRINTS"
                # laisser les prints POST et BeginPlay arriver
                $debutPrints = Get-Date
                while (((Get-Date) - $debutPrints).TotalSeconds -lt 15) {
                    Start-Sleep -Seconds 2
                    if (-not (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue)) { break }
                }
                break
            }
        }
        Start-Sleep -Seconds 2
    }
    try { $rawFinal = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
    $preVu  = ($null -ne $rawFinal -and $rawFinal.Contains("LoadMap PRE hook declenche"))
    $postVu = ($null -ne $rawFinal -and $rawFinal.Contains("LoadMap POST hook declenche"))
    $bpVu   = ($null -ne $rawFinal -and $rawFinal.Contains("BeginPlay post hook declenche"))
} else {
    Write-Host "ERREUR : le jeu n'a pas ete lance dans les 5 minutes."
}

$vivant = [bool](Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue)

if ($sortie -eq "PRINTS" -and $vivant) {
    Write-Host ""
    Write-Host "PRE VU (PRE=$preVu POST=$postVu BP=$bpVu), jeu vivant : dispatch REPARE."
    Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
    $verdict = "DISPATCH_OK"
} elseif ($sortie -ne "PAS_JEU" -and -not $vivant) {
    Write-Host ""
    Write-Host "LE JEU EST MORT, prints PRE=$preVu POST=$postVu BP=$bpVu."
    Write-Host "Attente 10 s : le rapporteur de crash finit d'ecrire le dump..."
    Start-Sleep -Seconds 10
    $uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
        Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-10) } |
        Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($uecc) {
        Copy-Item $uecc.FullName $preuves -Recurse -Force
        Write-Host "Preuve UECC copiee : $($uecc.Name)"
        $bilanLignes += "UECC du run manuel : $($uecc.Name)"
        $verdict = "CRASH"
    } else {
        Write-Host "Aucun rapport de crash recent : le jeu a probablement ete ferme a la main."
        $bilanLignes += "Jeu mort sans UECC recent (fermeture manuelle ?)"
        $verdict = "INCONNU"
    }
    Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
} else {
    if ($sortie -eq "FENETRE") {
        Write-Host ""
        Write-Host "Fenetre de 20 min ecoulee, jeu vivant, aucun print (PRE=$preVu)."
        Write-Host "La sauvegarde n'a pas ete chargee pendant la fenetre."
        Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
    }
    $verdict = "INCONNU"
}

if ($null -ne $rawFinal) {
    Set-Content -Path (Join-Path $preuves "UE4SS_log_vlayout_manuel.log") -Value $rawFinal -Encoding UTF8
    $lignesCles = ($rawFinal -split "`n") | Where-Object { $_ -match "VTable|customized|Layout|\[PROBE\]" } | Select-Object -First 40
    $bilanLignes += "Run manuel : sortie=$sortie PRE=$preVu POST=$postVu BP=$bpVu"
    $bilanLignes += $lignesCles
} else {
    $bilanLignes += "Run manuel : sortie=$sortie (log illisible ou absent)"
}

# ---------- PHASE 4 : nettoyage + bilan ----------
Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Copy-Item (Join-Path $sondeDir "Scripts\main.lua") $preuves -Force
Copy-Item (Join-Path $sondeDir "enabled.txt") $preuves -Force
Remove-Item $sondeDir -Recurse -Force
Write-Host ""
Write-Host "SONDE : ZZ_ProbeLoadMap supprimee de Mods (pile intacte)."

$bilanLignes += "VERDICT : $verdict (run manuel)"
$bilanChemin = Join-Path $preuves "bilan_vlayout_manuel_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
Set-Content -Path $bilanChemin -Value $bilanLignes -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "VERDICT DU TEST VTABLELAYOUT : $verdict"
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
    Write-Host "INCONNU : pas de chargement de carte pendant la fenetre de 20 min."
    Write-Host "Relance sonde_vlayout.bat et pense a cliquer Continuer au menu"
    Write-Host "principal pour charger une sauvegarde."
}
Write-Host ""
Write-Host "Bilan ecrit : $bilanChemin"
Write-Host "Les 2 fichiers de layout restent installes (officiels pour ce build)."
Write-Host "Pour les retirer : supprime VTableLayout.ini et MemberVariableLayout.ini dans :"
Write-Host "$ue4ss"
