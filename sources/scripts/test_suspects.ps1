# ============================================================
#  test_suspects.ps1 - v1.0 - 12/12/2026
#  TEST D'ABLATION pour le crash au boot du 02:10 (0xC0000005,
#  jeu mort ~31 s apres le lancement, SANS aucun clic).
#
#  Principe : le crash arrive tout seul pendant le boot. Ce test
#  demarre donc le jeu et l'observe SANS rien te demander :
#   - le jeu tient 180 s  -> boot SURVIVANT
#   - le jeu meurt avant  -> CRASH
#
#  Le test desactive les 4 mods suspects le temps du test :
#    RegionLevels, NoBossBloodRequirement,
#    NoPerkCorruptionRequirement, NoPerkTimeCost
#  puis reactive CEUX QU'IL A LUI-MEME DESACTIVES. Rien n'est
#  supprime, tout est reversible (enabled.txt <-> enabled.txt.off).
#  Un suspect deja desactive avant le test reste desactive.
#
#  2 boots sont enchaines automatiquement : le crash etant
#  intermittent (un boot OK a 01h52, un crash a 02h10), un seul
#  boot ne suffit pas a conclure.
#
#  Verdicts :
#   - SURVIVANT x2 : le boot tient sans les 4 suspects.
#     Prochaine etape : reactiver les suspects un par un.
#   - CRASH : le crash persiste sans les 4 suspects.
#     Le coupable est ailleurs : envoie le rapport a Vibe.
#
#  IMPORTANT : ce script ne touche PAS au rapporteur de crash
#  du jeu (CrashReportClient). Si le jeu crashe, on attend 20 s
#  pour laisser le rapport UECC s'ecrire, et on ne le tue jamais.
# ============================================================

$ErrorActionPreference = "Continue"

$ue4ss   = $PSScriptRoot
$binDir  = Split-Path $PSScriptRoot -Parent
$mods    = Join-Path $ue4ss "Mods"
$crashes = Join-Path $env:LOCALAPPDATA "Dawnwalker\Saved\Crashes"
$logPath = Join-Path $ue4ss "UE4SS.log"
$rapports = Join-Path $ue4ss "rapports_sessions"
$archives = Join-Path $rapports "archives"
$diagFlag = Join-Path $rapports "diag_en_cours.txt"

$suspects = @("RegionLevels", "NoBossBloodRequirement", "NoPerkCorruptionRequirement", "NoPerkTimeCost")
$nbBoots  = 2
$fenetre  = 180

New-Item -ItemType Directory -Path $archives -Force | Out-Null

# ---------- PHASE 0 : pre-flight ----------
Write-Host "=== TEST SUSPECTS v1.0 (crash au boot du 02:10) ==="
if (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue) {
    Write-Host "ERREUR : le jeu tourne deja. Ferme-le, puis relance test_suspects.bat."
    exit 1
}
if (Test-Path $diagFlag) {
    Write-Host "ERREUR : un diagnostic du lanceur n'a pas fini proprement."
    Write-Host "Lance d'abord Lancer-Jeu.bat une fois (il restaure tout seul),"
    Write-Host "puis relance ce test."
    exit 1
}
$offOrphelins = (Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName "enabled.txt.off") }).Count
if ($offOrphelins -gt 0) {
    $n = 0
    Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | ForEach-Object {
        $off = Join-Path $_.FullName "enabled.txt.off"
        $en  = Join-Path $_.FullName "enabled.txt"
        if ((Test-Path $off) -and (-not (Test-Path $en))) {
            Rename-Item $off -NewName "enabled.txt" -ErrorAction SilentlyContinue
            if (Test-Path $en) { $n++ }
        }
    }
    Write-Host "PRE-FLIGHT : $offOrphelins enabled.txt.off orphelin(s), $n restaure(s)."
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
$introuvables = @()
foreach ($s in $suspects) {
    if (-not (Test-Path (Join-Path $mods $s))) { $introuvables += $s }
}
if ($introuvables.Count -gt 0) {
    Write-Host "ERREUR : mod(s) suspect(s) introuvable(s) dans Mods :"
    foreach ($s in $introuvables) { Write-Host "  - $s" }
    exit 1
}
if (Test-Path $logPath) {
    $arch = Join-Path $archives "UE4SS_log_ts_$(Get-Date -Format 'yyyyMMdd_HHmmss').log"
    Move-Item $logPath $arch -Force
    Write-Host "PRE-FLIGHT : log precedent archive : $arch"
}
Write-Host "PRE-FLIGHT : exe : $($exe.FullName)"
Write-Host "PRE-FLIGHT : suspects desactives pendant le test :"
foreach ($s in $suspects) { Write-Host "  - $s" }
Write-Host "PRE-FLIGHT : $nbBoots boot(s) de $fenetre s, AUCUN clic necessaire."
Write-Host ""

# ---------- PHASE 1 : les boots ----------
$resultats = @()
for ($i = 1; $i -le $nbBoots; $i++) {
    $desactivesList = @()
    foreach ($s in $suspects) {
        $d   = Join-Path $mods $s
        $en  = Join-Path $d "enabled.txt"
        $off = Join-Path $d "enabled.txt.off"
        if ((Test-Path $en) -and (-not (Test-Path $off))) {
            Rename-Item $en -NewName "enabled.txt.off" -ErrorAction SilentlyContinue
            if (Test-Path $off) { $desactivesList += $s }
        }
    }
    Write-Host "--- BOOT $i/$nbBoots : $($desactivesList.Count) suspect(s) desactive(s), lancement du jeu ---"
    $proc = Start-Process -FilePath $exe.FullName -PassThru
    $t0 = Get-Date
    $verdict = "SURVIVANT"
    while ($true) {
        if ($proc.HasExited) { $verdict = "CRASH"; break }
        if (((Get-Date) - $t0).TotalSeconds -ge $fenetre) { break }
        Start-Sleep -Seconds 3
    }
    $duree = [int]((Get-Date) - $t0).TotalSeconds
    $ueccNom = ""
    if ($verdict -eq "CRASH") {
        Write-Host "BOOT $i : le jeu est MORT apres $duree s. Attente de 20 s pour"
        Write-Host "laisser le rapporteur de crash du jeu ecrire son dossier."
        Start-Sleep -Seconds 20
        $uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt $t0 } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($null -ne $uecc) { $ueccNom = $uecc.Name }
    } else {
        Write-Host "BOOT $i : $fenetre s tenues. Fermeture du jeu (au menu, sans risque)."
        Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 3
    }
    if (Test-Path $logPath) {
        $tsLog = Get-Date -Format 'yyyyMMdd_HHmmss'
        $archBoot = Join-Path $archives "UE4SS_log_suspects_boot${i}_$tsLog.log"
        Move-Item $logPath $archBoot -Force
        Write-Host "BOOT $i : log archive : $archBoot"
    }
    $restaures = 0
    foreach ($s in $desactivesList) {
        $d   = Join-Path $mods $s
        $en  = Join-Path $d "enabled.txt"
        $off = Join-Path $d "enabled.txt.off"
        if ((Test-Path $off) -and (-not (Test-Path $en))) {
            Rename-Item $off -NewName "enabled.txt" -ErrorAction SilentlyContinue
            if (Test-Path $en) { $restaures++ }
        }
    }
    Write-Host "BOOT $i : verdict $verdict ($duree s), $restaures suspect(s) reactive(s)."
    if ($ueccNom -ne "") { Write-Host "BOOT $i : rapport de crash du jeu : $ueccNom" }
    $ligne = "BOOT $i : $verdict ($duree s)"
    if ($ueccNom -ne "") { $ligne += " ; UECC : $ueccNom" }
    $resultats += $ligne
    if ($i -lt $nbBoots) { Start-Sleep -Seconds 5 }
}

# ---------- PHASE 2 : rapport ----------
$crashesVus = 0
foreach ($r in $resultats) { if ($r -match "^BOOT \d+ : CRASH") { $crashesVus++ } }
$verdictGlobal = "SURVIVANT_X$($nbBoots - $crashesVus)"
if ($crashesVus -gt 0) { $verdictGlobal = "CRASH_X$crashesVus" }
$rapport = @()
$rapport += "=== RAPPORT TEST SUSPECTS v1.0 DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$rapport += "Suspects desactives pendant le test : $($suspects -join ', ')"
$rapport += "Fenetre par boot : $fenetre s, boots : $nbBoots"
$rapport += ""
$rapport += "--- Resultats ---"
$rapport += $resultats
$rapport += ""
$rapport += "--- Verdict global : $verdictGlobal ---"
if ($crashesVus -eq 0) {
    $rapport += "Interpretation : le boot tient SANS les 4 suspects."
    $rapport += "Prochaine etape : reactiver les suspects UN PAR UN (Vibe te guide)."
} else {
    $rapport += "Interpretation : le crash persiste SANS les 4 suspects."
    $rapport += "Le coupable est ailleurs (ou le crash est tres intermittent)."
    $rapport += "Envoie ce rapport a Vibe, avec les logs archives."
}
$cheminRapport = Join-Path $rapports "test_suspects_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
Set-Content -Path $cheminRapport -Value $rapport -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "TEST TERMINE : $verdictGlobal"
Write-Host "Rapport : $cheminRapport"
Write-Host "En cas de probleme : colle le rapport a Vibe."
Write-Host "=================================================="
