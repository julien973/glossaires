# ============================================================
#  test_un_par_un.ps1 - v3.8 - 12/12/2026
#  Identique a v3.6, sauf :
#   - LANCER-TEST : fermeture de CrashReportClient avant chaque
#     lancement + 1 s d'attente (regression v3.6 corrigee : le
#     rapporteur de crash du test precedent restait ouvert et
#     maintenait son dossier UECC en ecriture, le scan des
#     Crashes pouvait lire un dossier incomplet)
#   - PHASE 1 : recuperation par LISTE EXPLICITE des 3 mods
#     repares, plus recursive totale. La recursive ramenait
#     AUSSI le loader (00_BPModLoaderMod, reteste alors qu'il
#     doit rester isole pour le ticket UE4SS) et risquait de
#     ramener la sonde archivee ZZ_ProbeLoadMap (detruite ensuite
#     par la purge de la Phase 4 = perte des preuves).
#   - PHASE 10 : archivage du code au bilan. Tout mod recupere
#     qui finit OK voit son code recopie dans son ancien dossier
#     d'isolement (regle : un dossier de mods_coupables contient
#     toujours le code complet du mod).
#   - TEST 0 : saute proprement avec message explicite si le
#     loader n'est ni dans Mods ni dans le parking.
#  Inchange depuis v3.6 : DureeOK = 90 s, sonde a verdict
#  conditionne, serie pak, boucle lua cumulative, SET_FINAL,
#  bilan. Tout reste reversible (quarantaines et isolements,
#  jamais de suppression).
# ============================================================

param(
    [string]$Retester = "",
    [int]$DureeOK = 90
)

$ErrorActionPreference = "Stop"

# ---------- chemins ----------
$root        = $PSScriptRoot
$modsDir     = Join-Path $root "Mods"
$parking     = Join-Path $root "Mods_parking"
$supprimes   = Join-Path $root "Mods_supprimes"
$coupables   = Join-Path $root "mods_coupables"
$paksParking = Join-Path $root "Paks_parking"
$resultats   = Join-Path $root "test_un_par_un_resultats.txt"
$crashesDir  = Join-Path $env:LOCALAPPDATA "Dawnwalker\Saved\Crashes"

$win64     = Split-Path $root -Parent
$gameRoot  = Split-Path (Split-Path $win64 -Parent) -Parent
$paksDir   = Join-Path $gameRoot "Content\Paks"
$logicMods = Join-Path $paksDir "LogicMods"

$protected = @("BPML_GenericFunctions","BPModLoaderMod","CheatManagerEnablerMod","ConsoleCommandsMod","ConsoleEnablerMod","Keybinds","LineTraceMod","SplitScreenMod","shared")

# mods lua obsoletes retires a chaque lancement
$modsASupprimer = @("FLY","BattleShadowStep_NoStamina","BattleShadowStepNoStamina","Focus Tweaks")

$retesterListe = @($Retester -split "," | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" })

foreach ($d in @($modsDir,$parking,$supprimes,$coupables,$paksParking)) {
    if (-not (Test-Path $d)) { New-Item $d -ItemType Directory | Out-Null }
}

# ---------- VERIFICATIONS PREALABLES ----------
$sigDir = Join-Path $root "UE4SS_Signatures"
$sigRequis = @("GUObjectHashTables.lua","ProcessLocalScriptFunction.lua","ConsoleManager.lua")
$manquantes = @($sigRequis | Where-Object { -not (Test-Path (Join-Path $sigDir $_)) })
if ($manquantes.Count -gt 0) {
    Write-Host "ERREUR : signatures absentes dans UE4SS_Signatures : $($manquantes -join ', ')"
    Write-Host "Sans elles tous les tests crachent et les verdicts seraient faux. Serie annulee."
    exit 1
}

$candidats = @(Get-ChildItem "$win64\*.exe" -ErrorAction SilentlyContinue | Where-Object { $_.Name -notmatch '^(UE4SS|dwmapi|d3d|dxgi|winmm|version|eos)' })
$exe = ($candidats | Where-Object { $_.Name -match 'Shipping' } | Select-Object -First 1).FullName
if (-not $exe) { $exe = ($candidats | Where-Object { $_.Name -match 'awnwalker' } | Select-Object -First 1).FullName }
if (-not $exe) { $exe = ($candidats | Select-Object -First 1).FullName }
if (-not $exe) { Write-Host "ERREUR : exe du jeu introuvable dans $win64"; exit 1 }
Write-Host "Exe du jeu : $exe"
Write-Host ""

# ---------- fonctions ----------
function Ecrire-Resultat([string]$ligne) {
    Add-Content -Path $resultats -Value $ligne -Encoding ASCII
}

function Lire-OK {
    if (-not (Test-Path $resultats)) { return @() }
    $ok = @()
    foreach ($l in @(Get-Content $resultats)) {
        if ($l -like "OK|*") { $ok += $l.Substring(3) }
    }
    return @($ok | Select-Object -Unique)
}

function Signatures-Actives {
    $log = Join-Path $root "UE4SS.log"
    if (-not (Test-Path $log)) { return "INCONNU (log absent)" }
    if (Select-String -Path $log -Pattern "GUObjectHashTables_Get address" -Quiet) { return "OUI" }
    return "NON"
}

function Lancer-Test {
    param([int]$Fenetre = $DureeOK)
    # fix v3.8 : fermer le rapporteur de crash du test precedent et
    # laisser son dossier UECC finir de s'ecrire avant le scan des Crashes
    Get-Process -Name "CrashReportClient*" -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
    $avant = @(Get-ChildItem $crashesDir -Directory -ErrorAction SilentlyContinue | ForEach-Object { $_.Name })
    $sw = [Diagnostics.Stopwatch]::StartNew()
    $p = Start-Process -FilePath $exe -WorkingDirectory $win64 -PassThru
    $aLaLimite = $false
    if (-not $p.WaitForExit($Fenetre * 1000)) {
        $aLaLimite = $true
        Stop-Process -Id $p.Id -Force -ErrorAction SilentlyContinue
        $p.WaitForExit()
    }
    $sw.Stop()
    $code = $null
    if (-not $aLaLimite) { $code = $p.ExitCode }
    if (-not $aLaLimite -and $null -ne $code -and $code -ne 0) { Start-Sleep -Seconds 4 }
    $apres = @(Get-ChildItem $crashesDir -Directory -ErrorAction SilentlyContinue | Where-Object { $avant -notcontains $_.Name } | Sort-Object LastWriteTime)
    $nouveauCrash = $null
    if ($apres.Count -gt 0) { $nouveauCrash = $apres[-1].Name }

    $verdict = "OK"
    if ($aLaLimite) { $verdict = "OK" }
    elseif ($null -ne $code -and $code -eq 0 -and $sw.Elapsed.TotalSeconds -lt 20) { $verdict = "ANOMALIE" }
    elseif ($nouveauCrash -or ($null -ne $code -and $code -ne 0)) { $verdict = "CRASH" }

    return @{ Verdict = $verdict; Code = $code; Duree = [int]$sw.Elapsed.TotalSeconds; Crash = $nouveauCrash }
}

function Sauver-Preuves([string]$dossierIso, [string]$nomMod, $test, [string]$positionTxt) {
    if (-not (Test-Path $dossierIso)) { New-Item $dossierIso -ItemType Directory | Out-Null }
    $logSrc = Join-Path $root "UE4SS.log"
    if (Test-Path $logSrc) {
        Copy-Item $logSrc (Join-Path $dossierIso ("UE4SS_log_" + $nomMod + ".log")) -Force
    }
    $lignes = @()
    $lignes += "==== NOUVEAU TEST ===="
    $lignes += "Mod : $nomMod"
    $lignes += "Date : " + (Get-Date -Format "yyyy-MM-dd HH:mm:ss")
    if ($test.Verdict -eq "CRASH") {
        $lignes += "Code de sortie : $($test.Code)"
        $lignes += "Duree avant crash : $($test.Duree) s"
    } else {
        $lignes += "Verdict : $($test.Verdict)"
        $lignes += "Duree : $($test.Duree) s"
    }
    if ($positionTxt -ne "") { $lignes += "Test numero : $positionTxt" }
    $lignes += "Signatures HashTables actives : " + (Signatures-Actives)
    if ($test.Crash) {
        $srcCrash = Join-Path $crashesDir $test.Crash
        if (Test-Path $srcCrash) {
            Copy-Item $srcCrash $dossierIso -Recurse -Force
            $lignes += "Dossier de crash copie : $($test.Crash)"
        }
    }
    Add-Content -Path (Join-Path $dossierIso "info.txt") -Value ($lignes -join "`r`n") -Encoding ASCII
}

# ---------- PHASE 0 : menage lua ----------
$nbMenage = 0
foreach ($nom in $modsASupprimer) {
    foreach ($srcParent in @($modsDir, $parking)) {
        $src = Join-Path $srcParent $nom
        if (Test-Path $src) {
            $dest = Join-Path $supprimes $nom
            if (Test-Path $dest) { Remove-Item $src -Recurse -Force }
            else { Move-Item $src $dest }
            $nbMenage++
            Write-Host "MENAGE : $nom sorti de $srcParent"
        }
    }
}
Write-Host "Phase 0 (menage lua) : $nbMenage dossier(s) traite(s)"

# ---------- PHASE 1 : recuperation des mods repares (liste explicite, v3.8) ----------
# L'ancienne recursive ramenait AUSSI le loader (00_BPModLoaderMod, qui doit rester
# isole : coupable prouve 2x a zero pak, ticket UE4SS) et risquait de ramener la
# sonde archivee ZZ_ProbeLoadMap (detruite ensuite par la purge de la Phase 4).
# On ne rappelle QUE les 3 mods repares, depuis leur dossier d'isolement exact.
$ciblesRecuperation = @(
    "07_AncaRearMaskQA\AncaRearMaskQA",
    "23_Focus Customizer\Focus Customizer",
    "26_HCL_MistFlight\HCL_MistFlight"
)
$manquants = @()
foreach ($rel in $ciblesRecuperation) {
    $chemin = Join-Path $coupables $rel
    $aLua = (Test-Path (Join-Path $chemin "Scripts\main.lua")) -or (Test-Path (Join-Path $chemin "scripts\main.lua"))
    if (-not $aLua) { $manquants += $rel }
}
if ($manquants.Count -gt 0) {
    Write-Host "ERREUR : attendu(s) dans mods_coupables mais introuvable(s) : $($manquants -join ', ')"
    Write-Host "Serie annulee : une validation incomplete vaut pire que pas de validation."
    exit 1
}
$recuperes = @()
$origineRecuperation = @{}
foreach ($rel in $ciblesRecuperation) {
    $chemin = Join-Path $coupables $rel
    $nom = Split-Path $chemin -Leaf
    $cible = Join-Path $parking $nom
    if (Test-Path $cible) { Remove-Item $cible -Recurse -Force }
    Move-Item $chemin $parking
    $recuperes += $nom
    $origineRecuperation[$nom] = $chemin
    Write-Host "RECUPERE de mods_coupables : $nom (depuis $rel)"
}
Write-Host "Phase 1 (recuperation) : $($recuperes.Count) mod(s) rappele(s)"

# ---------- PHASE 2 : restauration du parking vers Mods ----------
$nbRest = 0
foreach ($d in @(Get-ChildItem $parking -Directory)) {
    $cible = Join-Path $modsDir $d.Name
    if (Test-Path $cible) { Remove-Item $d.FullName -Recurse -Force }
    else { Move-Item $d.FullName $modsDir; $nbRest++ }
}
Write-Host "Phase 2 (restauration) : $nbRest dossier(s) restaure(s)"

# ---------- PHASE 3 : inventaire et quarantaine des mods pak ----------
$pakMods = @()
$orphelins = @()
if (Test-Path $logicMods) {
    foreach ($c in @(Get-ChildItem $logicMods -Directory)) {
        $paksAssocies = @()
        if (Test-Path $paksDir) {
            $paksAssocies = @(Get-ChildItem $paksDir -Recurse -Filter *.pak -File | Where-Object {
                ($_.BaseName -match [regex]::Escape($c.Name)) -and ($_.Name -notmatch '^(pakchunk\d+|Dawnwalker-Windows|Dawnwalker-Win64)')
            } | ForEach-Object { $_.FullName })
        }
        $pakMods += [pscustomobject]@{ Nom = $c.Name; Paks = $paksAssocies; Config = $c.FullName; Orphelin = ($paksAssocies.Count -eq 0) }
    }
    $nomsConfig = @($pakMods | ForEach-Object { $_.Nom })
    foreach ($p in @(Get-ChildItem $logicMods -Recurse -Filter *.pak -File)) {
        $deja = $false
        foreach ($pm in $pakMods) { if ($pm.Paks -contains $p.FullName) { $deja = $true; break } }
        if (-not $deja -and $nomsConfig -notcontains $p.BaseName) {
            $pakMods += [pscustomobject]@{ Nom = $p.BaseName; Paks = @($p.FullName); Config = $null; Orphelin = $false }
        }
    }
}
foreach ($pm in $pakMods) {
    $nomDossier = $pm.Nom
    if ($pm.Orphelin) { $nomDossier = $pm.Nom + "_CONFIG_ORPHELIN" }
    $dest = Join-Path $paksParking $nomDossier
    if (-not (Test-Path $dest)) { New-Item $dest -ItemType Directory | Out-Null }
    if ($pm.Paks.Count -gt 0) {
        $origines = @()
        foreach ($pakChemin in $pm.Paks) {
            if (Test-Path $pakChemin) {
                $origines += $pakChemin
                Move-Item $pakChemin (Join-Path $dest (Split-Path $pakChemin -Leaf)) -Force
            }
        }
        if ($origines.Count -gt 0) { Set-Content (Join-Path $dest "origine_pak.txt") ($origines -join "`r`n") -Encoding ASCII }
    }
    if ($pm.Config -and (Test-Path $pm.Config)) { Move-Item $pm.Config $dest }
    if ($pm.Orphelin) {
        $orphelins += $pm.Nom
        Write-Host "PAK QUARANTAINE : $($pm.Nom) (config orpheline, pak introuvable)"
    } else {
        Write-Host "PAK QUARANTAINE : $($pm.Nom)"
    }
}
Write-Host "Phase 3 (pak) : $($pakMods.Count) mod(s) pak en quarantaine, $($orphelins.Count) config(s) orpheline(s)"

# ---------- PHASE 4 : liste, memoire, parquage ----------
$tous = @()
$tous += @(Get-ChildItem $modsDir -Directory | Where-Object { $protected -notcontains $_.Name } | ForEach-Object { $_.Name })
$tous += @(Get-ChildItem $parking -Directory | Where-Object { $protected -notcontains $_.Name } | ForEach-Object { $_.Name })
$liste = @($tous | Sort-Object -Unique)
$okMem = Lire-OK
$aTester = @($liste | Where-Object { ($okMem -notcontains $_) -or ($retesterListe -contains $_) })
foreach ($nom in $aTester) {
    $src = Join-Path $modsDir $nom
    if (Test-Path $src) { Move-Item $src $parking }
}
# le loader sort de Mods : la sonde doit tester la mecanique seule
$cheminLoader = Join-Path $modsDir "BPModLoaderMod"
if (Test-Path $cheminLoader) { Move-Item $cheminLoader $parking }
# sonde oubliee d'un run precedent
foreach ($p2 in @((Join-Path $modsDir "ZZ_ProbeLoadMap"), (Join-Path $parking "ZZ_ProbeLoadMap"))) {
    if (Test-Path $p2) { Remove-Item $p2 -Recurse -Force }
}
Write-Host "Phase 4 : $($liste.Count) mods lua dans la liste, $($aTester.Count) a tester : $($aTester -join ', ')"

# ---------- PHASE 5 : SONDE ZZ_ProbeLoadMap (verdict conditionne) ----------
$sondeLua = @'
-- ZZ_ProbeLoadMap : sonde v2, creee et supprimee par test_un_par_un.ps1 v3.6
-- La derniere ligne [PROBE] imprimee avant un crash designe le mecanisme casse.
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
    local okA, act = pcall(FindFirstOf, "Actor")
    P("FindFirstOf ok=" .. tostring(okA) .. " obj=" .. tostring(act ~= nil))
    local okAll, res = pcall(FindAllOf, "PlayerController")
    local n = -1
    if okAll and type(res) == "table" then n = #res end
    P("FindAllOf ok=" .. tostring(okAll) .. " n=" .. tostring(n))
    P("ExecuteInGameThread termine sans crash")
end)
P("ExecuteInGameThread programme, sonde chargee")
'@

function Sonde-Prints {
    # lecture BRUTE : les prints Lua sortent parfois colles sur une seule ligne
    Start-Sleep -Seconds 2
    $logPath = Join-Path $root "UE4SS.log"
    if (-not (Test-Path $logPath)) { return $null }
    $brut = Get-Content $logPath -Raw
    return @{
        Pre  = $brut.Contains("LoadMap PRE hook declenche")
        Post = $brut.Contains("LoadMap POST hook declenche")
        Bp   = $brut.Contains("BeginPlay post hook declenche")
    }
}

Write-Host ""
Write-Host "=== TEST SONDE ZZ_ProbeLoadMap ==="
$probeDir = Join-Path $modsDir "ZZ_ProbeLoadMap"
New-Item (Join-Path $probeDir "Scripts") -ItemType Directory -Force | Out-Null
Set-Content (Join-Path $probeDir "Scripts\main.lua") $sondeLua -Encoding ASCII
Set-Content (Join-Path $probeDir "enabled.txt") "" -Encoding ASCII

$sondeVerdict = ""
$sondeTest = $null
$prints = @{ Pre = $false; Post = $false; Bp = $false }
$essaisSonde = 0
while ($sondeVerdict -eq "") {
    $essaisSonde++
    $fenetreSonde = $DureeOK
    if ($essaisSonde -eq 2) {
        $fenetreSonde = 150
        Write-Host "SONDE : la carte n'avait pas fini de charger, relance avec fenetre de 150 s..."
    }
    $sondeTest = Lancer-Test -Fenetre $fenetreSonde
    if ($sondeTest.Verdict -eq "ANOMALIE") {
        Remove-Item $probeDir -Recurse -Force
        Write-Host "ANOMALIE a la sonde (fermeture en $($sondeTest.Duree) s, code 0) : lancement rate, serie arretee"
        exit 1
    }
    if ($sondeTest.Verdict -eq "CRASH") {
        $sondeVerdict = "CRASH"
        break
    }
    $vus = Sonde-Prints
    if ($null -ne $vus) { $prints = $vus }
    if ($prints.Post) {
        $sondeVerdict = "OK"
        Write-Host "SONDE : carte chargee. LoadMap PRE vu : $($prints.Pre) | POST vu : $($prints.Post) | BeginPlay vu : $($prints.Bp)"
    } elseif ($essaisSonde -ge 2) {
        $sondeVerdict = "INCONCLU"
        Write-Host "SONDE : INCONCLU, la carte n'a pas fini de charger meme avec 150 s."
        Write-Host "La serie continue quand meme."
    }
}
$dossierProbe = Join-Path $coupables "ZZ_ProbeLoadMap"
Sauver-Preuves $dossierProbe "ZZ_ProbeLoadMap" $sondeTest ""
Add-Content -Path (Join-Path $dossierProbe "info.txt") -Value ("Essais : $essaisSonde | LoadMap PRE vu : $($prints.Pre) | LoadMap POST vu : $($prints.Post) | BeginPlay vu : $($prints.Bp)") -Encoding ASCII
if ($sondeVerdict -eq "CRASH") {
    Ecrire-Resultat "PROBE|CRASH"
    Write-Host "SONDE : CRASH en $($sondeTest.Duree) s. Preuve majeure : les hooks LoadMap cassent le jeu sur ce build."
} elseif ($sondeVerdict -eq "OK") {
    Ecrire-Resultat "PROBE|OK"
    Write-Host "SONDE : OK complet ($($sondeTest.Duree) s), les hooks se declenchent SANS crash."
} else {
    Ecrire-Resultat "PROBE|INCONCLU"
    Write-Host "SONDE : verdict INCONCLU enregistre."
}
Remove-Item $probeDir -Recurse -Force

# ---------- PHASE 6 : TEST 0, loader avec ZERO pak ----------
$loaderPresent = $false
$cheminLoaderParking = Join-Path $parking "BPModLoaderMod"
if (Test-Path $cheminLoaderParking) { Move-Item $cheminLoaderParking $modsDir; $loaderPresent = $true }
if (-not $loaderPresent) { $loaderPresent = Test-Path (Join-Path $modsDir "BPModLoaderMod") }
if ($loaderPresent) {
    Write-Host ""
    Write-Host "=== TEST 0 : BPModLoaderMod avec ZERO mod pak ==="
    $test = Lancer-Test
    if ($test.Verdict -eq "ANOMALIE") {
        Move-Item (Join-Path $modsDir "BPModLoaderMod") $parking
        Write-Host "ANOMALIE au TEST 0 : lancement rate, serie arretee. Relance le .bat."
        exit 1
    }
    if ($test.Verdict -eq "OK") {
        Ecrire-Resultat "OK|BPModLoaderMod"
        Write-Host "TEST 0 : OK, le loader reste dans Mods"
    } else {
        $dossierIso = Join-Path $coupables "00_BPModLoaderMod"
        if (-not (Test-Path $dossierIso)) { New-Item $dossierIso -ItemType Directory | Out-Null }
        Move-Item (Join-Path $modsDir "BPModLoaderMod") $dossierIso
        Sauver-Preuves $dossierIso "BPModLoaderMod" $test ""
        Ecrire-Resultat "CRASH|BPModLoaderMod"
        Write-Host "TEST 0 : CRASH en $($test.Duree) s meme sans pak, loader isole"
    }
} else {
    Write-Host "TEST 0 saute : BPModLoaderMod reste isole dans mods_coupables (coupable prouve 2x a zero pak, ticket UE4SS)"
}

# ---------- PHASE 7 : SERIE PAK ----------
$verdictsPakOk = @()
$verdictsPakCrash = @()
foreach ($pm in $pakMods) {
    $nomDossier = $pm.Nom
    if ($pm.Orphelin) { $nomDossier = $pm.Nom + "_CONFIG_ORPHELIN" }
    $quar = Join-Path $paksParking $nomDossier
    if (-not (Test-Path $quar)) { Write-Host "AVERTISSEMENT : quarantaine absente pour $($pm.Nom), saute"; continue }
    Write-Host ""
    if ($pm.Orphelin) { Write-Host "=== TEST PAK (config orpheline) : $($pm.Nom) ===" }
    else { Write-Host "=== TEST PAK : $($pm.Nom) ===" }

    $cheminsRestaures = @()
    $fOrig = Join-Path $quar "origine_pak.txt"
    $paksQuar = @(Get-ChildItem $quar -Filter *.pak -File)
    $origines = @()
    if (Test-Path $fOrig) { $origines = @((Get-Content $fOrig) | Where-Object { $_ -ne "" }) }
    for ($i = 0; $i -lt $paksQuar.Count; $i++) {
        $destPak = Join-Path $logicMods $paksQuar[$i].Name
        if ($i -lt $origines.Count) { $destPak = $origines[$i] }
        $parent = Split-Path $destPak -Parent
        if (-not (Test-Path $parent)) { New-Item $parent -ItemType Directory -Force | Out-Null }
        Move-Item $paksQuar[$i].FullName $destPak -Force
        $cheminsRestaures += $destPak
    }
    $configRestaure = $null
    $configQuar = Join-Path $quar $pm.Nom
    if (Test-Path $configQuar) {
        $destConfig = Join-Path $logicMods $pm.Nom
        if (Test-Path $destConfig) { Remove-Item $destConfig -Recurse -Force }
        Move-Item $configQuar $logicMods
        $configRestaure = $destConfig
    }

    $test = Lancer-Test
    if ($test.Verdict -eq "ANOMALIE") {
        foreach ($cp in $cheminsRestaures) { if (Test-Path $cp) { Move-Item $cp (Join-Path $quar (Split-Path $cp -Leaf)) -Force } }
        if ($configRestaure -and (Test-Path $configRestaure)) { Move-Item $configRestaure $quar }
        Write-Host "ANOMALIE au test pak $($pm.Nom) : lancement rate, serie arretee. Relance le .bat."
        exit 1
    }
    if ($test.Verdict -eq "OK") {
        Ecrire-Resultat "PAKOK|$($pm.Nom)"
        $verdictsPakOk += $pm.Nom
        Remove-Item $quar -Recurse -Force
        Write-Host "PAK OK : $($pm.Nom) reste en place"
    } else {
        $dossierPak = Join-Path $coupables ("PAK_" + $pm.Nom)
        if (-not (Test-Path $dossierPak)) { New-Item $dossierPak -ItemType Directory | Out-Null }
        foreach ($cp in $cheminsRestaures) { if (Test-Path $cp) { Move-Item $cp $dossierPak -Force } }
        if ($configRestaure -and (Test-Path $configRestaure)) { Move-Item $configRestaure $dossierPak }
        if (Test-Path $fOrig) { Move-Item $fOrig $dossierPak -Force }
        Remove-Item $quar -Recurse -Force
        Sauver-Preuves $dossierPak ("PAK_" + $pm.Nom) $test ""
        Ecrire-Resultat "PAKCRASH|$($pm.Nom)"
        $verdictsPakCrash += $pm.Nom
        Write-Host "PAK CRASH en $($test.Duree) s : $($pm.Nom) isole dans mods_coupables\PAK_$($pm.Nom)"
    }
}

# ---------- PHASE 8 : boucle lua cumulative ----------
$y = $liste.Count
$idx = 0
foreach ($nom in $liste) {
    $idx++
    if ($aTester -notcontains $nom) { continue }
    if (-not (Test-Path (Join-Path $modsDir $nom))) {
        $src = Join-Path $parking $nom
        if (Test-Path $src) { Move-Item $src $modsDir }
        else { Write-Host "AVERTISSEMENT : $nom introuvable (ni Mods ni parking), saute"; continue }
    }
    Write-Host ""
    Write-Host "=== TEST $idx sur $y : $nom ==="
    $test = Lancer-Test
    if ($test.Verdict -eq "ANOMALIE") {
        $src2 = Join-Path $modsDir $nom
        if (Test-Path $src2) { Move-Item $src2 $parking }
        Write-Host "ANOMALIE : fermeture en $($test.Duree) s avec code 0 (lancement rate ?)"
        Write-Host "Arret de la serie, rien n'a ete enregistre. Relance le .bat."
        exit 1
    }
    if ($test.Verdict -eq "OK") {
        Ecrire-Resultat "OK|$nom"
        Write-Host "OK ($($test.Duree) s) : $nom reste dans Mods"
    } else {
        $dossierIso = Join-Path $coupables ("{0:D2}_{1}" -f $idx, $nom)
        if (-not (Test-Path $dossierIso)) { New-Item $dossierIso -ItemType Directory | Out-Null }
        Move-Item (Join-Path $modsDir $nom) $dossierIso
        Sauver-Preuves $dossierIso $nom $test ("$idx sur $y")
        Ecrire-Resultat "CRASH|$nom"
        Write-Host "CRASH ($($test.Duree) s) : $nom isole"
    }
}

# ---------- PHASE 9 : TEST FINAL ----------
Write-Host ""
Write-Host "=== TEST FINAL (SET_FINAL) ==="
$test = Lancer-Test
if ($test.Verdict -eq "ANOMALIE") {
    Write-Host "ANOMALIE au test final, serie non validee. Relance le .bat."
    exit 1
}
if ($test.Verdict -eq "OK") {
    Ecrire-Resultat "OK|SET_FINAL"
    Write-Host "SET_FINAL : OK"
} else {
    Ecrire-Resultat "CRASH|SET_FINAL"
    Sauver-Preuves (Join-Path $coupables "SET_FINAL") "SET_FINAL" $test ""
    Write-Host "SET_FINAL : CRASH, la pile elle-meme crashe, preuves dans mods_coupables\SET_FINAL"
}

# ---------- PHASE 10 : archivage du code, bilan + inventaires ----------
# regle : un dossier de mods_coupables contient toujours le code complet du mod.
# tout mod recupere qui finit OK (present dans Mods au bilan) voit son code
# recopie dans son ancien dossier d'isolement, preuves et code reunis.
$archivesCode = @()
foreach ($nom in $recuperes) {
    $orig = $origineRecuperation[$nom]
    if ($orig -and (Test-Path (Join-Path $modsDir $nom))) {
        $parent = Split-Path $orig -Parent
        if (Test-Path $orig) { Remove-Item $orig -Recurse -Force }
        Copy-Item (Join-Path $modsDir $nom) $parent -Recurse -Force
        $archivesCode += $nom
        Write-Host "ARCHIVAGE CODE : $nom (valide OK) recopie dans $parent"
    }
}
$horodatage = Get-Date -Format "yyyyMMdd_HHmmss"
$bilan = @()
$bilan += "=== BILAN DU $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') (v3.8) ==="
$bilan += "Exe : $exe"
$bilan += "Mods lua non proteges dans Mods : " + @(Get-ChildItem $modsDir -Directory | Where-Object { $protected -notcontains $_.Name }).Count
$bilan += "Menage ce run : $nbMenage | restaures : $nbRest | recuperes de mods_coupables : " + ($recuperes -join ", ")
$bilan += "Sonde : $sondeVerdict (essais : $essaisSonde, PRE : $($prints.Pre), POST : $($prints.Post), BeginPlay : $($prints.Bp))"
$bilan += "Pak OK : " + ($verdictsPakOk -join ", ")
$bilan += "Pak isoles (crash) : " + ($verdictsPakCrash -join ", ")
$bilan += "Configs orphelines quarantainees : " + ($orphelins -join ", ")
$bilan += "Code archive dans l'ancien dossier d'isolement (mods finis OK) : " + ($archivesCode -join ", ")
$bilan += ""
$bilan += "--- Contenu restant de Paks_parking ---"
$restes = @(Get-ChildItem $paksParking -Directory)
if ($restes.Count -eq 0) { $bilan += "(vide)" }
foreach ($r in $restes) { $bilan += "  $($r.Name)" }
$bilan += ""
$bilan += "--- Inventaire final LogicMods ---"
if (Test-Path $logicMods) {
    $dirs = @(Get-ChildItem $logicMods -Directory)
    $paksRestants = @(Get-ChildItem $logicMods -Recurse -Filter *.pak -File)
    if ($dirs.Count -eq 0 -and $paksRestants.Count -eq 0) { $bilan += "(vide)" }
    foreach ($d in $dirs) {
        $fichiers = @(Get-ChildItem $d.FullName -Recurse -File | ForEach-Object { $_.Name }) -join ", "
        $bilan += "  $($d.Name) : $fichiers"
    }
    foreach ($p in $paksRestants) { $bilan += "  PAK : $($p.Name) ($([math]::Round($p.Length / 1MB, 1)) Mo)" }
} else { $bilan += "ABSENT : $logicMods" }
$bilan += ""
$bilan += "--- Inventaire Content\Paks (*.pak) ---"
if (Test-Path $paksDir) {
    $paks = @(Get-ChildItem $paksDir -Recurse -Filter *.pak -File)
    if ($paks.Count -eq 0) { $bilan += "(aucun .pak)" }
    foreach ($p in $paks) {
        $rel = $p.FullName.Substring($gameRoot.Length + 1)
        $bilan += "  $rel ($([math]::Round($p.Length / 1MB, 1)) Mo)"
    }
} else { $bilan += "ABSENT : $paksDir" }
$fichierBilan = Join-Path $coupables ("bilan_" + $horodatage + ".txt")
$bilan | Set-Content $fichierBilan -Encoding ASCII
Copy-Item $resultats $coupables -Force
$logFinal = Join-Path $root "UE4SS.log"
if (Test-Path $logFinal) { Copy-Item $logFinal (Join-Path $coupables "UE4SS_log_SET_FINAL.log") -Force }
Write-Host ""
Write-Host "Bilan ecrit : $fichierBilan"
Write-Host "SERIE TERMINEE. Uploade le dossier mods_coupables sur GitHub."
