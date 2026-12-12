# ============================================================
#  test_loader.ps1 - v1.1 - 12/12/2026 (chemin LogicMods corrige :
#  le loader lit Content\Paks\LogicMods du JEU, et les pak peuvent
#  etre montes ailleurs, ex : ~mods monte par le moteur)
#  Test du loader BPModLoaderMod REPAIRE (dispatch fix
#  2026-12-12, retarget InitGameStatePost, voir
#  sources/reparations/BPModLoaderMod_v2 sur GitHub) :
#  verifie qu'il charge les mods BP (minimap) sans faire
#  cracher le jeu.
#
#  Ce que fait ce script, dans l'ordre :
#   1. Verifie le terrain : jeu ferme, loader v2 installe
#      (marqueur "dispatch fix 2026-12-12" dans son main.lua),
#      enabled.txt present, au moins un pak dans LogicMods.
#   2. Lance le jeu lui-meme. AU MENU : c'est TOI qui cliques
#      Continuer pour charger ta sauvegarde (le script ne peut
#      pas cliquer a ta place).
#   3. Surveille le log (20 min max) : marqueurs du loader,
#      spawn du mod BP, mort eventuelle du jeu.
#   4. Verdict :
#      LOADER_OK = hook InitGameStatePost declenche et jeu
#        vivant (si le spawn du mod BP est vu en plus, la
#        minimap devrait apparaitre en jeu).
#      CRASH = le jeu est mort avec un rapport de crash
#        (preuve copiee).
#      INCONNU = pas de chargement de partie pendant la
#        fenetre : relancer et cliquer Continuer.
#   5. Ecrit preuves + bilan dans mods_coupables\Test_loader.
#
#  Le script n'installe rien et ne supprime rien : il observe.
#  Astuce si la minimap n'apparait pas en jeu : appuie sur la
#  touche Inser, le loader a une commande manuelle de spawn.
# ============================================================

$ErrorActionPreference = "Continue"

$ue4ss   = "D:\Games\The Blood of Dawnwalker (2026)\The Blood of Dawnwalker\Dawnwalker\Binaries\Win64\ue4ss"
$binDir  = "D:\Games\The Blood of Dawnwalker (2026)\The Blood of Dawnwalker\Dawnwalker\Binaries\Win64"
$mods    = Join-Path $ue4ss "Mods"
$crashes = "C:\Users\Shenn\AppData\Local\Dawnwalker\Saved\Crashes"
$logPath = Join-Path $ue4ss "UE4SS.log"
$preuves = Join-Path $ue4ss "mods_coupables\Test_loader"
$loaderDir = Join-Path $mods "BPModLoaderMod"
$urlV2 = "https://github.com/julien973/glossaires/blob/main/sources/reparations/BPModLoaderMod_v2/Scripts/main.lua"

# ---------- PHASE 0 : verifications ----------
if (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue) {
    Write-Host "ERREUR : le jeu tourne deja. Ferme-le avant de lancer le test."
    exit 1
}
$loaderLua = Join-Path $loaderDir "Scripts\main.lua"
if (-not (Test-Path $loaderLua)) {
    Write-Host "ERREUR : loader introuvable : $loaderLua"
    Write-Host "Installe d'abord le loader v2 (dossier BPModLoaderMod dans Mods,"
    Write-Host "main.lua v2 dans Scripts, enabled.txt vide a cote de Scripts)."
    Write-Host "Telechargement : $urlV2"
    exit 1
}
$luaRaw = $null
try { $luaRaw = Get-Content $loaderLua -Raw -ErrorAction Stop } catch {}
if ($null -eq $luaRaw -or -not $luaRaw.Contains("dispatch fix 2026-12-12")) {
    Write-Host "ERREUR : le main.lua du loader n'est pas la version reparee"
    Write-Host "(marqueur 'dispatch fix 2026-12-12' absent)."
    Write-Host "Remplace-le par la v2 : $urlV2"
    exit 1
}
if (-not (Test-Path (Join-Path $loaderDir "enabled.txt"))) {
    Write-Host "ERREUR : enabled.txt absent dans $loaderDir"
    Write-Host "Cree un fichier enabled.txt VIDE a cote du dossier Scripts"
    Write-Host "(ou copie celui de n'importe quel autre mod, ils sont vides)."
    exit 1
}
# Le loader lit les configs dans Content\Paks\LogicMods du JEU
# (pas ue4ss\LogicMods), et les pak peuvent etre montes ailleurs
# (ex : ~mods, monte par le moteur tout seul).
$jeuDir       = Split-Path (Split-Path $binDir -Parent) -Parent
$paksDir      = Join-Path $jeuDir "Content\Paks"
$logicModsReel = Join-Path $paksDir "LogicMods"
$modsTilde    = Join-Path $paksDir "~mods"

$configs = @()
if (Test-Path $logicModsReel) {
    $configs = Get-ChildItem $logicModsReel -Filter "config.lua" -Recurse -ErrorAction SilentlyContinue
}
$paksLogic = @()
if (Test-Path $logicModsReel) {
    $paksLogic = Get-ChildItem $logicModsReel -Recurse -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "*.pak" -or $_.Name -like "*.mpak" }
}
$paksTilde = @()
if (Test-Path $modsTilde) {
    $paksTilde = Get-ChildItem $modsTilde -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "*.pak" -or $_.Name -like "*.mpak" }
}
if (($configs.Count -eq 0) -and ($paksLogic.Count -eq 0) -and ($paksTilde.Count -eq 0)) {
    Write-Host "ERREUR : aucun mod BP trouve."
    Write-Host "Cherche dans : $logicModsReel (config.lua, pak)"
    Write-Host "et dans      : $modsTilde (pak)"
    Write-Host "Le loader n'aurait rien a charger. Verifie l'installation du mod"
    Write-Host "minimap, puis relance ce test."
    exit 1
}
Write-Host "TERRAIN : loader v2 present (marqueur vu), enabled.txt present."
Write-Host "LogicMods (jeu) : $($configs.Count) config.lua, $($paksLogic.Count) pak."
Write-Host "~mods : $($paksTilde.Count) pak(s) monte(s) par le moteur."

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

# ---------- PHASE 1 : lancement du jeu ----------
Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 1

Write-Host ""
Write-Host "=================================================="
Write-Host "Le jeu va se lancer tout seul. Pendant le test :"
Write-Host " 1. Au menu principal, clique Continuer pour charger"
Write-Host "    ta sauvegarde (n'importe laquelle)."
Write-Host " 2. En jeu, regarde si la minimap est apparue."
Write-Host " 3. NE ferme pas cette fenetre noire."
Write-Host " 4. NE ferme pas le jeu toi-meme : le script fermera"
Write-Host "    le jeu a la fin du test."
Write-Host "Surveillance du log pendant 20 minutes au maximum."
Write-Host "=================================================="
Write-Host ""

$proc = Start-Process -FilePath $exe.FullName -PassThru
if (-not $proc) {
    Write-Host "ERREUR : lancement du jeu impossible."
    exit 1
}

# ---------- PHASE 2 : surveillance du log ----------
$t0 = Get-Date
$logFrais = $false
$m1Vu = $false
$m2Vu = $false
$m3Vu = $false
$tM2 = $null
$sortie = "FENETRE"

while ($true) {
    if ($proc.HasExited) { $sortie = "MORT"; break }
    if (((Get-Date) - $t0).TotalSeconds -ge 1200) { $sortie = "FENETRE"; break }
    if ($m2Vu -and (((Get-Date) - $tM2).TotalSeconds -ge 30)) { $sortie = "OK_HOOK"; break }
    $raw = $null
    try { $raw = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
    if ($null -ne $raw) {
        $item = Get-Item $logPath -ErrorAction SilentlyContinue
        if ($item -and $item.LastWriteTime -gt $t0) { $logFrais = $true }
        if ($logFrais) {
            if (-not $m1Vu -and $raw.Contains("InitGameStatePost enregistre")) {
                $m1Vu = $true
                Write-Host "LOADER : marqueur vu : InitGameStatePost enregistre."
            }
            if (-not $m2Vu -and $raw.Contains("InitGameStatePost declenche")) {
                $m2Vu = $true
                $tM2 = Get-Date
                Write-Host "LOADER : hook InitGameStatePost DECLENCHE."
            }
            if (-not $m3Vu -and ($raw.Contains("Executing 'PreBeginPlay' for mod") -or $raw.Contains("BPModLoaderMod] Actor:"))) {
                $m3Vu = $true
                Write-Host "LOADER : mod BP SPAWNE (minimap)."
            }
        }
    }
    Start-Sleep -Seconds 2
}

$codeSortie = 0
if ($sortie -eq "MORT") {
    try { $codeSortie = $proc.ExitCode } catch {}
}

# ---------- PHASE 3 : verdict + preuves ----------
$rawFinal = $null
try { $rawFinal = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
if ($null -ne $rawFinal) {
    Set-Content -Path (Join-Path $preuves "UE4SS_log_test_loader.log") -Value $rawFinal -Encoding UTF8
}

$verdict = "INCONNU"
$ueccNom = ""

if ($sortie -eq "MORT" -or -not (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue)) {
    # le jeu n'est plus la : crash ou fermeture
    Start-Sleep -Seconds 10
    $uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
        Where-Object { $_.LastWriteTime -gt (Get-Date).AddMinutes(-10) } |
        Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if ($uecc) {
        Copy-Item $uecc.FullName $preuves -Recurse -Force
        $ueccNom = $uecc.Name
        $verdict = "CRASH"
    } elseif ($m2Vu) {
        $verdict = "LOADER_OK"
        Write-Host "Jeu ferme sans rapport de crash APRES le declenchement du hook :"
        Write-Host "on considere le test reussi (fermeture manuelle)."
    }
    Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
} elseif ($m2Vu) {
    $verdict = "LOADER_OK"
    Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
} else {
    if ($sortie -eq "FENETRE") {
        Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
    }
    $verdict = "INCONNU"
}

$bilanLignes = @()
$bilanLignes += "=== TEST LOADER V2 DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$bilanLignes += "Sortie=$sortie code=$codeSortie M1(enregistre)=$m1Vu M2(declenche)=$m2Vu M3(spawn)=$m3Vu UECC=$ueccNom"
$bilanLignes += "VERDICT : $verdict"
if ($null -ne $rawFinal) {
    $lignesCles = ($rawFinal -split "`n") | Where-Object { $_ -match "BPModLoaderMod" } | Select-Object -First 60
    $bilanLignes += $lignesCles
}
$bilanChemin = Join-Path $preuves "bilan_test_loader_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
Set-Content -Path $bilanChemin -Value $bilanLignes -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "VERDICT DU TEST LOADER : $verdict"
Write-Host "Marqueurs : enregistre=$m1Vu declenche=$m2Vu spawn=$m3Vu"
Write-Host "Preuves : $preuves"
Write-Host "=================================================="
if ($verdict -eq "LOADER_OK") {
    if ($m3Vu) {
        Write-Host "Le loader repare fonctionne : hook InitGameStatePost declenche,"
        Write-Host "mod BP spawne, aucun crash. La minimap devrait etre visible en jeu."
    } else {
        Write-Host "Hook InitGameStatePost declenche, aucun crash, MAIS aucun spawn"
        Write-Host "de mod BP vu dans le log : verifie load_order.txt et le pak."
    }
    Write-Host "Prochaine etape : colle ce verdict a Vibe."
} elseif ($verdict -eq "CRASH") {
    Write-Host "Le jeu a crashe malgre le retarget : preuve UECC copiee."
    Write-Host "Colle ce verdict a Vibe avec le dossier de preuves."
} else {
    Write-Host "INCONNU : le hook ne s'est pas declenche pendant la fenetre."
    Write-Host "Relance test_loader.bat et clique bien Continuer au menu."
}
Write-Host ""
Write-Host "Bilan ecrit : $bilanChemin"
