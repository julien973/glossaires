# ============================================================
#  lancer_jeu.ps1 - v1.0 - 12/12/2026
#  LANCEUR-SURVEILLANT de The Blood of Dawnwalker.
#  C'est LE moyen de lancer le jeu : jamais manuellement.
#
#  Ce que fait ce script, dans l'ordre :
#   1. PRE-FLIGHT : jeu ferme, restauration d'un eventuel
#      diagnostic interrompu, etat du loader et des ini (alerte
#      seulement), archivage du log de la session precedente.
#   2. LANCE le jeu, puis SURVEILLANCE CHIRURGICALE en direct :
#      chaque ligne du log est attribuee a son mod, compte des
#      lignes et des erreurs par mod, erreurs affichees en live,
#      resume toutes les 60 s. Pas de limite de duree : la
#      session finit quand TU quittes le jeu.
#   3. SI CRASH : le rapport de crash est capture (UECC + log),
#      puis RELANCE AUTOMATIQUE UNE FOIS en MODE DIAGNOSTIC :
#      tous les mods desactives, une sonde isolee a la place.
#      Verdict : BASE_OK (le jeu tient sans aucun mod) ou
#      CRASH_MEME_SANS_MODS (probleme UE4SS/jeu, pas un mod).
#      Les mods sont ensuite restaures automatiquement.
#   4. RAPPORT DE SESSION dans ue4ss\rapports_sessions :
#      tableau par mod (lignes, erreurs), erreurs detaillees,
#      30 dernieres lignes avant un crash, verdict diagnostic.
#
#  La fenetre noire doit rester OUVERTE pendant le jeu : c'est
#  elle qui surveille et qui ecrit le rapport. Ne ferme le jeu
#  que normalement (menu > quitter) : le rapport dit SESSION_OK.
# ============================================================

$ErrorActionPreference = "Continue"

$ue4ss   = "D:\Games\The Blood of Dawnwalker (2026)\The Blood of Dawnwalker\Dawnwalker\Binaries\Win64\ue4ss"
$binDir  = "D:\Games\The Blood of Dawnwalker (2026)\The Blood of Dawnwalker\Dawnwalker\Binaries\Win64"
$mods    = Join-Path $ue4ss "Mods"
$crashes = "C:\Users\Shenn\AppData\Local\Dawnwalker\Saved\Crashes"
$logPath = Join-Path $ue4ss "UE4SS.log"
$rapports = Join-Path $ue4ss "rapports_sessions"
$archives = Join-Path $rapports "archives"
$crashDir = Join-Path $rapports "crashes"
$diagFlag = Join-Path $rapports "diag_en_cours.txt"
$fenetreDiag = 300

New-Item -ItemType Directory -Path $archives -Force | Out-Null
New-Item -ItemType Directory -Path $crashDir -Force | Out-Null

function Restaure-Mods {
    $n = 0
    Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | ForEach-Object {
        $off = Join-Path $_.FullName "enabled.txt.off"
        $en  = Join-Path $_.FullName "enabled.txt"
        if ((Test-Path $off) -and (-not (Test-Path $en))) {
            Rename-Item $off -NewName "enabled.txt" -ErrorAction SilentlyContinue
            if (Test-Path $en) { $n++ }
        }
    }
    return $n
}

function Desactive-Mods {
    $n = 0
    Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | ForEach-Object {
        $en  = Join-Path $_.FullName "enabled.txt"
        $off = Join-Path $_.FullName "enabled.txt.off"
        if ((Test-Path $en) -and (-not (Test-Path $off))) {
            Rename-Item $en -NewName "enabled.txt.off" -ErrorAction SilentlyContinue
            if (Test-Path $off) { $n++ }
        }
    }
    return $n
}

# ---------- PHASE 0 : pre-flight ----------
if (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue) {
    Write-Host "ERREUR : le jeu tourne deja. Ferme-le, puis relance Lancer-Jeu.bat"
    Write-Host "(c'est lui qui doit lancer le jeu, jamais toi)."
    exit 1
}
if (Test-Path $diagFlag) {
    Write-Host "ALERTE : un diagnostic precedent n'a pas fini proprement."
    $n = Restaure-Mods
    Remove-Item $diagFlag -Force -ErrorAction SilentlyContinue
    Write-Host "RESTAURE : $n mod(s) reactive(s)."
}
$offRestants = (Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName "enabled.txt.off") }).Count
if ($offRestants -gt 0) {
    $n = Restaure-Mods
    Write-Host "ALERTE : $offRestants fichier(s) enabled.txt.off trainaient, $n restaure(s)."
}
$loaderLua = Join-Path $mods "BPModLoaderMod\Scripts\main.lua"
if (Test-Path $loaderLua) {
    $t = $null
    try { $t = Get-Content $loaderLua -Raw -ErrorAction Stop } catch {}
    if ($null -ne $t -and $t.Contains("dispatch fix 2026-12-12")) {
        Write-Host "PRE-FLIGHT : loader v2 present (marqueur OK)."
    } else {
        Write-Host "ALERTE : le main.lua du loader ne contient pas le marqueur du"
        Write-Host "dispatch fix 2026-12-12. Verifie que c'est bien la v2."
    }
} else {
    Write-Host "ALERTE : loader BPModLoaderMod introuvable dans Mods."
}
foreach ($f in @("VTableLayout.ini", "MemberVariableLayout.ini")) {
    if (Test-Path (Join-Path $ue4ss $f)) {
        Write-Host "PRE-FLIGHT : $f present."
    } else {
        Write-Host "ALERTE : $f absent (layout officiel du build)."
    }
}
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
$modsActifs = (Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName "enabled.txt") }).Count
Write-Host "PRE-FLIGHT : $modsActifs mod(s) actif(s), exe : $($exe.FullName)"
if (Test-Path $logPath) {
    $arch = Join-Path $archives "UE4SS_log_$(Get-Date -Format 'yyyyMMdd_HHmmss').log"
    Move-Item $logPath $arch -Force
    Write-Host "PRE-FLIGHT : log precedent archive : $arch"
}
Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue

# ---------- PHASE 1 : lancement + surveillance ----------
Write-Host ""
Write-Host "=================================================="
Write-Host "LANCEMENT DU JEU. La fenetre noire reste OUVERTE :"
Write-Host "c'est elle qui surveille la session, mod par mod."
Write-Host "Joue normalement. Quitte le jeu par le menu quand"
Write-Host "tu veux arreter : le rapport s'ecrit tout seul."
Write-Host "=================================================="
Write-Host ""

$proc = Start-Process -FilePath $exe.FullName -PassThru
if (-not $proc) {
    Write-Host "ERREUR : lancement du jeu impossible."
    exit 1
}
$debutSession = Get-Date
$stats = @{}
$lignesErreur = @()
$dernieresLignes = New-Object System.Collections.Queue
$totalLignes = 0
$modsDemarres = 0
$dernierResume = Get-Date
$stream = $null
$reader = $null

while (-not $proc.HasExited) {
    Start-Sleep -Seconds 3
    if ($null -eq $reader -and (Test-Path $logPath)) {
        try {
            $stream = New-Object System.IO.FileStream($logPath, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
            $reader = New-Object System.IO.StreamReader($stream)
        } catch {}
    }
    $chunk = $null
    if ($null -ne $reader) {
        try { $chunk = $reader.ReadToEnd() } catch {}
    }
    if ($chunk) {
        foreach ($ligne in ($chunk -split "`r?`n")) {
            if ($ligne.Trim() -eq "") { continue }
            $totalLignes++
            $dernieresLignes.Enqueue($ligne)
            if ($dernieresLignes.Count -gt 50) { $null = $dernieresLignes.Dequeue() }
            if ($ligne -match "Starting Lua mod '([^']+)'") {
                $modsDemarres++
            }
            $modNom = $null
            if ($ligne -match "\[Lua\] \[([^\]]+)\]") { $modNom = $Matches[1] }
            $estErreur = $false
            if ($ligne -match "not valid|error|failed|erreur|exception|could not") { $estErreur = $true }
            if ($modNom) {
                if (-not $stats.ContainsKey($modNom)) { $stats[$modNom] = @{ Lignes = 0; Erreurs = 0 } }
                $stats[$modNom].Lignes = $stats[$modNom].Lignes + 1
                if ($estErreur) { $stats[$modNom].Erreurs = $stats[$modNom].Erreurs + 1 }
            }
            if ($estErreur -and $lignesErreur.Count -lt 100) {
                $lignesErreur += $ligne
                Write-Host "ERREUR LIVE : $ligne" -ForegroundColor Red
            }
        }
    }
    if (((Get-Date) - $dernierResume).TotalSeconds -ge 60) {
        $dernierResume = Get-Date
        $modsVus = $stats.Keys.Count
        $totalErr = 0
        foreach ($k in $stats.Keys) { $totalErr += $stats[$k].Erreurs }
        Write-Host "SURVEILLANCE : $totalLignes lignes, $modsVus mods actifs, $totalErr erreur(s)."
    }
}
$duree = (Get-Date) - $debutSession
try { $codeSortie = $proc.ExitCode } catch { $codeSortie = 0 }
$dernierChunk = $null
if ($null -ne $reader) {
    try { $dernierChunk = $reader.ReadToEnd() } catch {}
    try { $reader.Close() } catch {}
    $stream = $null
    $reader = $null
}
if ($dernierChunk) {
    foreach ($ligne in ($dernierChunk -split "`r?`n")) {
        if ($ligne.Trim() -eq "") { continue }
        $totalLignes++
        $dernieresLignes.Enqueue($ligne)
        if ($dernieresLignes.Count -gt 50) { $null = $dernieresLignes.Dequeue() }
        $modNom = $null
        if ($ligne -match "\[Lua\] \[([^\]]+)\]") { $modNom = $Matches[1] }
        if ($modNom) {
            if (-not $stats.ContainsKey($modNom)) { $stats[$modNom] = @{ Lignes = 0; Erreurs = 0 } }
            $stats[$modNom].Lignes = $stats[$modNom].Lignes + 1
        }
    }
}

# ---------- determination crash ----------
Start-Sleep -Seconds 5
$uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-5) } |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
$crash = $false
$ueccNom = ""
if ($codeSortie -ne 0 -or $null -ne $uecc) { $crash = $true }
if ($null -ne $uecc) {
    $ueccNom = $uecc.Name
    Copy-Item $uecc.FullName $crashDir -Recurse -Force
    Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Write-Host "CRASH DETECTE : rapport $ueccNom copie dans rapports_sessions\crashes." -ForegroundColor Red
}

# ---------- PHASE 2 : diagnostic si crash ----------
$diagVerdict = ""
$diagDetail = ""
if ($crash) {
    Write-Host ""
    Write-Host "=================================================="
    Write-Host "MODE DIAGNOSTIC : tous les mods vont etre desactives"
    Write-Host "et le jeu relance avec une sonde isolee, pour dire si"
    Write-Host "le jeu tient SANS AUCUN mod (5 minutes)."
    Write-Host "=================================================="
    if (Test-Path $logPath) {
        Move-Item $logPath (Join-Path $crashDir "UE4SS_log_crash_$(Get-Date -Format 'yyyyMMdd_HHmmss').log") -Force
    }
    Set-Content -Path $diagFlag -Value "diag" -Encoding ASCII
    $desactives = Desactive-Mods
    Write-Host "DIAG : $desactives mod(s) desactive(s) (enabled.txt -> .off)."
    $sondeDir = Join-Path $mods "ZZ_ProbeDiag"
    if (Test-Path $sondeDir) { Remove-Item $sondeDir -Recurse -Force }
    New-Item -ItemType Directory -Path (Join-Path $sondeDir "Scripts") -Force | Out-Null
    $sondeLua = @'
-- ZZ_ProbeDiag : sonde isolee du mode diagnostic de lancer_jeu.ps1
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
    Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
    $procDiag = Start-Process -FilePath $exe.FullName -PassThru
    $tDiag = Get-Date
    $diagVerdict = "INCONNU"
    $sondeVue = $false
    while ($true) {
        if ($procDiag.HasExited) { break }
        if (((Get-Date) - $tDiag).TotalSeconds -ge $fenetreDiag) { $diagVerdict = "BASE_OK"; break }
        $rawDiag = $null
        try { $rawDiag = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
        if ($null -ne $rawDiag) {
            $itemDiag = Get-Item $logPath -ErrorAction SilentlyContinue
            if ($itemDiag -and $itemDiag.LastWriteTime -gt $tDiag) {
                if (-not $sondeVue -and $rawDiag.Contains("sonde demarree")) {
                    $sondeVue = $true
                    Write-Host "DIAG : sonde chargee, UE4SS fonctionne."
                }
            }
        }
        Start-Sleep -Seconds 3
    }
    if ($diagVerdict -ne "BASE_OK") {
        Start-Sleep -Seconds 10
        $ueccDiag = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-3) } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($null -ne $ueccDiag) {
            $diagVerdict = "CRASH_MEME_SANS_MODS"
            Copy-Item $ueccDiag.FullName $crashDir -Recurse -Force
            $diagDetail = "UECC du diagnostic : $($ueccDiag.Name)"
        } else {
            $diagVerdict = "INCONNU"
            $diagDetail = "le jeu est mort sans rapport pendant le diagnostic"
        }
        Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    } else {
        Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
        $diagDetail = "boot + menu tenus $fenetreDiag s sans aucun mod"
    }
    Copy-Item (Join-Path $sondeDir "Scripts\main.lua") $crashDir -Force
    Remove-Item $sondeDir -Recurse -Force
    $restaures = Restaure-Mods
    Remove-Item $diagFlag -Force -ErrorAction SilentlyContinue
    Write-Host "DIAG : verdict $diagVerdict ($diagDetail)."
    Write-Host "DIAG : $restaures mod(s) reactive(s), sonde supprimee."
}

# ---------- PHASE 3 : rapport de session ----------
$verdictSession = "SESSION_OK"
if ($crash) { $verdictSession = "CRASH" }
$rapport = @()
$rapport += "=== RAPPORT DE SESSION DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$rapport += "Duree : $([int]$duree.TotalMinutes) min, lignes de log : $totalLignes, mods demarres : $modsDemarres"
$rapport += "Verdict session : $verdictSession (code de sortie : $codeSortie)"
if ($crash) { $rapport += "Rapport de crash : $ueccNom (copie dans rapports_sessions\crashes)" }
$rapport += ""
$rapport += "--- Activite par mod (lignes / erreurs) ---"
foreach ($k in ($stats.Keys | Sort-Object)) {
    $rapport += ("{0} : {1} ligne(s), {2} erreur(s)" -f $k, $stats[$k].Lignes, $stats[$k].Erreurs)
}
$rapport += ""
if ($lignesErreur.Count -gt 0) {
    $rapport += "--- Erreurs de la session (max 100) ---"
    $rapport += $lignesErreur
    $rapport += ""
}
if ($crash) {
    $rapport += "--- 30 dernieres lignes avant la mort ---"
    $fin = @()
    while ($dernieresLignes.Count -gt 30) { $null = $dernieresLignes.Dequeue() }
    while ($dernieresLignes.Count -gt 0) { $fin += $dernieresLignes.Dequeue() }
    $rapport += $fin
    $rapport += ""
    $rapport += "--- Diagnostic (relance sans aucun mod, sonde isolee) ---"
    $rapport += "Verdict : $diagVerdict ($diagDetail)"
}
$cheminRapport = Join-Path $rapports "session_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
Set-Content -Path $cheminRapport -Value $rapport -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "SESSION TERMINEE : $verdictSession"
if ($crash) {
    Write-Host "Diagnostic : $diagVerdict"
    Write-Host "BASE_OK = le crash vient d'un mod (voir le rapport),"
    Write-Host "CRASH_MEME_SANS_MODS = probleme jeu/UE4SS, pas un mod."
} else {
    Write-Host "Aucun crash. Bon jeu."
}
Write-Host "Rapport : $cheminRapport"
Write-Host "En cas de probleme : colle le rapport a Vibe."
Write-Host "=================================================="
