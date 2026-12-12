# ============================================================
# empaqueter_fixes.ps1 v1.0 (12/12/2026)
# Cree un zip PAR mod patche, pret a distribuer, dans le
# dossier paquets_fixes a cote de ce script :
#   "<Nom> (fix for ue4ss 4.0.0).zip"
# Le zip contient le dossier du mod (nom propre, sans prefix
# d'ordre de chargement) + un README.txt public en anglais.
# SECURITE : le Scripts\main.lua local est verifie par md5
# contre la version patchee du depot GitHub. Un mod non
# patche n'est JAMAIS empaquete sous un nom de fix.
# Placement : dossier ue4ss, a cote de UE4SS.log et de Mods\.
# Lanceur : Empaqueter-Fixes.bat (double-clic).
# Rejouable : les zips existants sont remplaces.
# INVENTAIRE : un zip dont le mod n'est pas empaquete ce tour (mod
# retire de Mods\, ou main.lua non patche) est DEPLACE dans
# paquets_fixes\_obsoletes\, jamais supprime. Les dossiers de Mods\
# hors liste sont listes a la fin (nouveaux mods a me signaler).
# ============================================================

$version = "1.1"
$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "empaqueter_fixes.ps1 v$version" -ForegroundColor Cyan
Write-Host "Zips individuels des mods patches (fix for ue4ss 4.0.0)"
Write-Host ""

$ue4ss   = $PSScriptRoot
$modsDir = Join-Path $ue4ss "Mods"
$sortie  = Join-Path $ue4ss "paquets_fixes"

if (-not (Test-Path -LiteralPath $modsDir)) {
    Write-Host "[ERREUR] Dossier Mods introuvable : $modsDir" -ForegroundColor Red
    Write-Host "Le script doit etre POSE dans le dossier ue4ss (a cote du dossier Mods)."
    exit 1
}
if (-not (Test-Path -LiteralPath $sortie)) { New-Item -ItemType Directory -Path $sortie | Out-Null }

# Mods patches : nom propre (sans prefix d'ordre), motif de recherche dans
# Mods\, md5 ATTENDU de Scripts\main.lua (version patchee du depot), et
# description du correctif pour le README public (anglais).
$MODS = @(
    @{ nom = "BPModLoaderMod"
       motif = "*BPModLoaderMod*"
       md5 = "a673c1c3e954fb94d1cda9b08fbd2236"
       fixe = "The LoadMap post hook was replaced by an InitGameStatePost hook (the workaround discussed in UE4SS issue #1391): on this game build, triggering the LoadMap hook crashed the game before the Lua callback could run. Blueprint mods load again, without the crash." }
    @{ nom = "AncaRearMaskQA"
       motif = "*AncaRearMaskQA*"
       md5 = "2d2b8c0a4d883930485bca57fda7d89b"
       fixe = "The LoadMap hooks were removed (triggering them crashed the game on this build before the Lua callback could run). The outfit patch now applies through a ClientRestart hook plus a periodic check in the game thread." }
    @{ nom = "Focus Customizer"
       motif = "*Focus?Customizer*"
       md5 = "a404358db3370526b17d0c75fc0f7b16"
       fixe = "RegisterLoadMapPreHook was removed (triggering it crashed the game on this build before the Lua callback could run); the mod now applies its settings through safer hooks only." }
    @{ nom = "HCL_MistFlight"
       motif = "*HCL*MistFlight*"
       md5 = "e3684350670e522da6a193a0ecff2cff"
       fixe = "The LoadMap hooks were removed (triggering them crashed the game on this build before the Lua callback could run); flight state is now reset by a ClientRestart hook." }
    @{ nom = "RegionLevels"
       motif = "*RegionLevels*"
       md5 = "2b4db4cb784d74a5565b7fcebc18a83c"
       fixe = "At startup the mod searched for the PlayerController from the mod thread (a full walk of the game object array), racing the game thread while it creates objects at boot; on rare boots this crashed the game natively. The search now runs in the game thread (ExecuteInGameThread); the map level labels behave exactly as before." }
)

$ok = 0
$absents = 0
$nonPatches = 0
$crees = @()

foreach ($m in $MODS) {
    $nom = $m.nom
    Write-Host ("=== {0} ===" -f $nom)
    $candidats = @(Get-ChildItem -LiteralPath $modsDir -Directory | Where-Object { $_.Name -like $m.motif })
    if ($candidats.Count -eq 0) {
        Write-Host "  [ABSENT] aucun dossier ne correspond dans Mods\" -ForegroundColor Yellow
        $absents++
        continue
    }
    $choisi = $null
    foreach ($c in $candidats) {
        $lua = Join-Path $c.FullName "Scripts\main.lua"
        if (-not (Test-Path -LiteralPath $lua)) {
            Write-Host ("  [IGNORE] {0} : pas de Scripts\main.lua" -f $c.Name) -ForegroundColor Yellow
            continue
        }
        $md5 = (Get-FileHash -LiteralPath $lua -Algorithm MD5).Hash.ToLower()
        if ($md5 -eq $m.md5) {
            if (-not $choisi) { $choisi = $c }
            else { Write-Host ("  [INFO] autre dossier patche ignore : {0}" -f $c.Name) -ForegroundColor Yellow }
        } else {
            Write-Host ("  [NON PATCHE] {0} : main.lua md5 {1}, attendu {2}" -f $c.Name, $md5, $m.md5) -ForegroundColor Red
            Write-Host "  Installe la version patchee (dossier sources/reparations du depot GitHub), puis relance."
        }
    }
    if (-not $choisi) {
        Write-Host "  [REFUS] aucune copie patchee : rien n'est empaquete pour ce mod." -ForegroundColor Red
        $nonPatches++
        continue
    }
    Write-Host ("  source : {0}" -f $choisi.Name)

    # Mise en scene : dossier du mod au nom propre + README.txt a la racine du zip
    $staging = Join-Path $sortie "_staging"
    if (Test-Path -LiteralPath $staging) { Remove-Item -LiteralPath $staging -Recurse -Force }
    New-Item -ItemType Directory -Path $staging | Out-Null
    $stagingMod = Join-Path $staging $nom
    New-Item -ItemType Directory -Path $stagingMod | Out-Null
    Copy-Item -Path (Join-Path $choisi.FullName "*") -Destination $stagingMod -Recurse -Force

    $ligne2 = '2. Extract the "' + $nom + '" folder into ue4ss\Mods\ (replace your existing copy of the mod).'
    $crlf = [string][char]13 + [string][char]10
    $readme = @(
        ($nom + ' (fix for ue4ss 4.0.0)'),
        '============================',
        '',
        'This zip contains the mod with an unofficial fix for crashes that happen',
        'with UE4SS 4.0.0 (Win64, standard zip) on The Blood of Dawnwalker',
        '(UE 5.5.4, Patch 4 build). All credit for the mod itself goes to its',
        'original author; this fix is unofficial and not endorsed by them.',
        '',
        'What was fixed:',
        $m.fixe,
        '',
        'Install:',
        '1. Close the game.',
        $ligne2,
        '3. Start the game.',
        '',
        'The Scripts\main.lua in this zip was verified by md5 against the patched',
        'version before packaging.'
    ) -join $crlf
    [IO.File]::WriteAllText((Join-Path $staging "README.txt"), $readme)

    $zip = Join-Path $sortie ($nom + ' (fix for ue4ss 4.0.0).zip')
    if (Test-Path -LiteralPath $zip) { Remove-Item -LiteralPath $zip -Force }
    Compress-Archive -Path (Join-Path $staging "*") -DestinationPath $zip
    Remove-Item -LiteralPath $staging -Recurse -Force
    $taille = [math]::Round((Get-Item -LiteralPath $zip).Length / 1KB, 1)
    Write-Host ("  OK : {0} ({1} Ko)" -f (Split-Path -Leaf $zip), $taille) -ForegroundColor Green
    $crees += (Split-Path -Leaf $zip)
    $ok++
    Write-Host ""
}

# ---- INVENTAIRE 1 : zips obsoletes ----
# Un zip n'est garde que si son mod a ete empaquete avec succes ce tour.
# Sinon (mod retire de Mods\, ou main.lua non patche), il est DEPLACE
# dans _obsoletes\ : jamais supprime, tu vides le dossier quand tu veux.
$obsoletes = 0
$stagingMort = Join-Path $sortie "_staging"
if (Test-Path -LiteralPath $stagingMort) { Remove-Item -LiteralPath $stagingMort -Recurse -Force }
foreach ($z in @(Get-ChildItem -LiteralPath $sortie -Filter "*.zip" -File)) {
    if ($crees -notcontains $z.Name) {
        $poubelle = Join-Path $sortie "_obsoletes"
        if (-not (Test-Path -LiteralPath $poubelle)) { New-Item -ItemType Directory -Path $poubelle | Out-Null }
        Move-Item -LiteralPath $z.FullName -Destination $poubelle -Force
        Write-Host ("[OBSOLETE] {0} deplace dans _obsoletes\ (mod retire ou non patche ce tour)" -f $z.Name) -ForegroundColor Yellow
        $obsoletes++
    }
}

# ---- INVENTAIRE 2 : dossiers de Mods\ hors liste ----
# Liste les mods installes qui ne sont PAS dans la table des 5 patches :
# un NOUVEAU mod apparait ici, signale-le pour l'ajouter a la table si
# tu le patches un jour. Ils sont juste listes, jamais touches.
$horsListe = @()
foreach ($d in @(Get-ChildItem -LiteralPath $modsDir -Directory)) {
    $couvert = $false
    foreach ($m in $MODS) { if ($d.Name -like $m.motif) { $couvert = $true; break } }
    if (-not $couvert) { $horsListe += $d.Name }
}

Write-Host ""
Write-Host ("BILAN : {0} zip(s) cree(s) dans paquets_fixes\, {1} absent(s), {2} non patche(s), {3} obsolete(s) deplace(s) dans _obsoletes\." -f $ok, $absents, $nonPatches, $obsoletes) -ForegroundColor Green
if ($nonPatches -gt 0) {
    Write-Host "Un mod non patche n'est jamais distribue sous un nom de fix : installe les versions patchees puis relance." -ForegroundColor Yellow
}
if ($obsoletes -gt 0) {
    Write-Host "Les zips obsoletes sont deplaces (pas supprimes) dans paquets_fixes\_obsoletes\ : vide ce dossier quand tu veux." -ForegroundColor Yellow
}
if ($horsListe.Count -gt 0) {
    Write-Host ("Mods installes hors liste ({0}, ignores) : {1}" -f $horsListe.Count, ($horsListe -join ", ")) -ForegroundColor DarkGray
    Write-Host "Un mod absent de la table ne sera jamais empaquete : signale-le pour l'ajouter si tu le patches un jour." -ForegroundColor DarkGray
}
