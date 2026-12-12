# ============================================================
#  test_regionlevels.ps1 - v1.0 - 12/12/2026
#  TEST D'ABLATION CIBLE : RegionLevels SEUL desactive,
#  4 boots automatiques de 180 s sans clic (le crash du 02:10
#  arrive seul au boot, ~31 s, personne ne touche rien).
#
#  POURQUOI ce test : le dump du crash 02:10 (analyse du 12/12)
#  montre un pointeur NULL dereference dans la colle Lua de
#  UE4SS.dll, appele DEPUIS le Lua d'un mod, et RegionLevels est
#  le suspect n.1 (dernier mod demarre, silencieux a la mort,
#  ses chaines Lua juste sous l'objet du crash).
#
#  CE QUE FAIT CE SCRIPT, dans l'ordre :
#   1. VERIFIE : jeu ferme, RegionLevels present, exe trouve.
#   2. DESACTIVE RegionLevels (enabled.txt -> enabled.txt.off).
#      Uniquement ce mod : les 57 autres restent actifs.
#   3. BOOT 1 a 4 : lance le jeu, surveille 180 s.
#      - le jeu meurt avant la fin = CRASH (on attend 20 s pour
#        laisser l'UECC et le dump UE4SS s'ecrire, JAMAIS on ne
#        tue CrashReportClient, puis on archive les preuves)
#      - le jeu tient 180 s = SURVIVANT (fermeture propre du
#        processus, log archive)
#   4. REACTIVE RegionLevels (seulement si C'EST CE SCRIPT qui
#      l'a desactive : s'il etait deja off avant le test, il
#      reste off).
#   5. RAPPORT : rapports_sessions\test_regionlevels_<ts>.txt
#      avec verdict par boot, verdict final, et lecture
#      statistique honnete.
#
#  DUREE : environ 15 minutes (4 x 180 s + temps de boot).
#  AUCUN CLIC : le jeu reste au menu, il se ferme tout seul.
#  Rien d'autre n'est modifie dans ton dossier ue4ss.
# ============================================================

param([int]$nbBoots = 4)

$ErrorActionPreference = "Continue"

$ue4ss    = $PSScriptRoot
$binDir   = Split-Path $PSScriptRoot -Parent
$mods     = Join-Path $ue4ss "Mods"
$crashes  = Join-Path $env:LOCALAPPDATA "Dawnwalker\Saved\Crashes"
$logPath  = Join-Path $ue4ss "UE4SS.log"
$rapports = Join-Path $ue4ss "rapports_sessions"
$crashDir = Join-Path $rapports "crashes"
$modTest  = Join-Path $mods "RegionLevels"
$fenetre  = 180

# ---------- PHASE 0 : verifications ----------
$exe = Get-ChildItem $binDir -Filter "Dawnwalker.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $exe) {
    Write-Host "ERREUR : Dawnwalker.exe introuvable dans $binDir."
    Write-Host "Ce script doit etre dans le dossier ue4ss (a cote de UE4SS.log)."
    exit 1
}
$jeuOuvert = Get-Process Dawnwalker* -ErrorAction SilentlyContinue
if ($jeuOuvert) {
    Write-Host "ERREUR : le jeu est deja lance. Ferme-le, puis relance."
    exit 1
}
$dejaOff = $false
if (Test-Path (Join-Path $modTest "enabled.txt.off")) {
    $dejaOff = $true
    Write-Host "NOTE : RegionLevels est deja desactive avant le test."
    Write-Host "Le test s'executera quand meme, et il restera off a la fin."
} elseif (-not (Test-Path (Join-Path $modTest "enabled.txt"))) {
    Write-Host "ERREUR : ue4ss\Mods\RegionLevels\enabled.txt introuvable."
    Write-Host "Verifie que le mod RegionLevels est bien installe."
    exit 1
}
if ($nbBoots -lt 1) { $nbBoots = 4 }
New-Item -ItemType Directory -Path $rapports -Force | Out-Null
New-Item -ItemType Directory -Path $crashDir -Force | Out-Null
$ts = Get-Date -Format "yyyyMMdd_HHmmss"
$cheminRapport = Join-Path $rapports "test_regionlevels_$ts.txt"
$rapport = @()
$rapport += "=== TEST REGIONLEVELS DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$rapport += "Ablation ciblee : RegionLevels seul desactive, $nbBoots boots de $fenetre s, aucun clic."
$rapport += ""

# ---------- PHASE 1 : desactivation de RegionLevels ----------
$desactiveParScript = $false
if (-not $dejaOff) {
    Move-Item (Join-Path $modTest "enabled.txt") (Join-Path $modTest "enabled.txt.off") -Force
    $desactiveParScript = $true
    Write-Host "RegionLevels DESACTIVE (enabled.txt -> enabled.txt.off)."
} else {
    Write-Host "RegionLevels deja off, on n'y touche pas."
}

# ---------- PHASE 2 : les boots ----------
$verdicts = @()
for ($b = 1; $b -le $nbBoots; $b++) {
    Write-Host ""
    Write-Host "=================================================="
    Write-Host "BOOT $b / $nbBoots : lancement du jeu (fenetre $fenetre s)."
    Write-Host "Ne touche a rien : le jeu reste au menu."
    Write-Host "=================================================="
    $t0 = Get-Date
    $proc = Start-Process -FilePath $exe.FullName -PassThru
    $mort = $false
    while (((Get-Date) - $t0).TotalSeconds -lt $fenetre) {
        Start-Sleep -Seconds 1
        $proc.Refresh()
        if ($proc.HasExited) { $mort = $true; break }
    }
    $duree = [int]((Get-Date) - $t0).TotalSeconds
    $verdictBoot = ""
    $detailsBoot = @()
    if ($mort) {
        $verdictBoot = "CRASH"
        Write-Host "BOOT $b : LE JEU EST MORT apres $duree s." -ForegroundColor Red
        Write-Host "Attente 20 s : les rapporteurs de crash ne sont JAMAIS tues."
        Start-Sleep -Seconds 20
        $uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt $t0 } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($null -ne $uecc) {
            Copy-Item $uecc.FullName $crashDir -Recurse -Force
            $detailsBoot += "UECC : $($uecc.Name) (copie dans rapports_sessions\crashes)"
        } else {
            $detailsBoot += "UECC : aucun rapport recent (comme au crash 02:10)"
        }
        $dump = Get-ChildItem $ue4ss -Filter "crash_*.dmp" -File -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt $t0 } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($null -ne $dump) {
            $detailsBoot += "Dump UE4SS : $($dump.Name) (dans le dossier ue4ss, A GARDER)"
        }
    } else {
        $verdictBoot = "SURVIVANT"
        Write-Host "BOOT $b : SURVIVANT ($duree s tenus). Fermeture propre du jeu."
        $proc.Kill()
        $proc.WaitForExit()
        Start-Sleep -Seconds 3
    }
    # archivage du log de ce boot
    $logArchive = Join-Path $rapports "UE4SS_log_regionlevels_boot$b`_$ts.log"
    if (Test-Path $logPath) { Copy-Item $logPath $logArchive -Force }
    # verifications de representativite
    $lignesRL = 0
    $lignesMods = 0
    if (Test-Path $logArchive) {
        $contenu = Get-Content $logArchive -ErrorAction SilentlyContinue
        $lignesRL = ($contenu | Where-Object { $_ -match "RegionLevels" }).Count
        $lignesMods = ($contenu | Where-Object { $_ -match "has enabled\.txt, starting mod" }).Count
    }
    $detailsBoot += "RegionLevels vu dans le log : $lignesRL ligne(s) (attendu : 0)"
    $detailsBoot += "Autres mods demarres : $lignesMods"
    $verdicts += $verdictBoot
    $rapport += "--- BOOT $b : $verdictBoot ($duree s) ---"
    $rapport += $detailsBoot
    $rapport += ""
    Write-Host "Log archive : $logArchive"
    Start-Sleep -Seconds 5
}

# ---------- PHASE 3 : restauration ----------
if ($desactiveParScript) {
    Move-Item (Join-Path $modTest "enabled.txt.off") (Join-Path $modTest "enabled.txt") -Force
    Write-Host "RegionLevels REACTIVE (enabled.txt restaure)."
    $rapport += "RegionLevels reactive automatiquement par le script."
} else {
    $rapport += "RegionLevels reste desactive (il l'etait deja avant le test)."
}
$rapport += ""

# ---------- PHASE 4 : verdict final ----------
$nbCrashes = ($verdicts | Where-Object { $_ -eq "CRASH" }).Count
$survivants = ($verdicts | Where-Object { $_ -eq "SURVIVANT" }).Count
$rapport += "=== VERDICT FINAL ==="
$rapport += "Boots : $nbBoots, SURVIVANT : $survivants, CRASH : $nbCrashes"
if ($nbCrashes -gt 0) {
    $rapport += "VERDICT : CRASH_SANS_REGIONLEVELS"
    $rapport += "Le jeu crashe MEME sans RegionLevels : ce mod est ACQUITTE"
    $rapport += "pour ce crash. Prochaine cible : le trio No* (NoBossBloodRequirement,"
    $rapport += "NoPerkCorruptionRequirement, NoPerkTimeCost), meme methode."
} else {
    $rapport += "VERDICT : SURVIVANT_X$nbBoots"
    $rapport += "Tous les boots ont tenu sans RegionLevels. LECTURE HONNETE :"
    $rapport += "si le crash reste a ~1 boot sur 4 avec RegionLevels, la chance"
    $rapport += "d'avoir $nbBoots boots propres alors qu'il serait innocent est de"
    $rapport += "$([math]::Round(100 * [math]::Pow(0.75, $nbBoots))) %."
    $rapport += "Plus ce nombre est bas, plus le signal est fort contre RegionLevels."
    $rapport += "Pour renforcer : relancer le test avec 8 boots (PowerShell :"
    $rapport += ".\test_regionlevels.ps1 -nbBoots 8)."
}
$rapport += ""
$rapport += "Le rapporteur de crash et les dumps ne sont jamais touches."
Set-Content -Path $cheminRapport -Value $rapport -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "TEST TERMINE : $survivants SURVIVANT(S) / $nbCrashes CRASH(S)"
Write-Host "Rapport : $cheminRapport"
Write-Host "Envoie le rapport (copier-coller ou fichier)."
Write-Host "=================================================="
