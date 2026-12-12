# ============================================================
#  empaqueter_ue4ss.ps1 - v1.3 - 12/12/2026 (controle du lanceur
#  passe a launch_game.ps1 v2.1 : le diagnostic apres crash se
#  declenche seulement avec le consentement de l'utilisateur)
#  v1.2 : edition anglaise
#  du paquet : launch_game.ps1 v2.0, Launch-Game.bat,
#  mods_manifest.csv, README.txt + CREDITS-LICENSE.txt en
#  anglais ; les messages de ce script restent en francais,
#  c'est un outil personnel qui ne va pas dans le paquet.
#  Construit le paquet Nexus "UE4SS Dawnwalker Preconfigure".
#
#  Ce que fait ce script, dans l'ordre :
#   1. VERIFIE la source (ce dossier ue4ss) : fichiers UE4SS,
#      signatures officielles, 2 ini de layout, loader v2
#      (marqueur dispatch fix), lanceur ANGLAIS v2.1,
#      manifeste des mods testes.
#   2. ASSEMBLE une copie propre dans un dossier temporaire :
#      UE4SS + configs + loader v2 + lanceur + manifeste +
#      README + CREDITS-LICENSE. TOUT le contenu personnel
#      est EXCLU : tes mods, logs, rapports, scripts de
#      test, dossier mods_coupables.
#   3. VERIFIE le contenu assemble (fichiers requis presents).
#   4. COMPRESSE en zip sur le Bureau :
#      UE4SS-Dawnwalker-Preconfig-v1.0.zip
#   5. Rend le rapport : taille, md5, nombre de fichiers.
#
#  Rien n'est modifie dans ton dossier ue4ss : le script ne
#  fait que COPIER vers un dossier temporaire puis compresser.
# ============================================================

$ErrorActionPreference = "Continue"

$ue4ss    = $PSScriptRoot
$version  = "1.0"
$stageRoot = Join-Path $env:TEMP "paquet_ue4ss_staging_v$version"
$stage    = Join-Path $stageRoot "ue4ss"
$zipChemin = Join-Path ([System.IO.Path]::GetFolderPath("Desktop")) "UE4SS-Dawnwalker-Preconfig-v$version.zip"

# ---------- PHASE 1 : verification de la source ----------
$requis = @(
    @{ Fichier = "UE4SS.dll"; Chemin = (Join-Path $ue4ss "UE4SS.dll") },
    @{ Fichier = "dwmapi.dll"; Chemin = (Join-Path $ue4ss "dwmapi.dll") },
    @{ Fichier = "UE4SS-settings.ini"; Chemin = (Join-Path $ue4ss "UE4SS-settings.ini") },
    @{ Fichier = "UE4SS_Signatures\GUObjectHashTables.lua"; Chemin = (Join-Path $ue4ss "UE4SS_Signatures\GUObjectHashTables.lua") },
    @{ Fichier = "VTableLayout.ini"; Chemin = (Join-Path $ue4ss "VTableLayout.ini") },
    @{ Fichier = "MemberVariableLayout.ini"; Chemin = (Join-Path $ue4ss "MemberVariableLayout.ini") },
    @{ Fichier = "Mods\BPModLoaderMod\Scripts\main.lua"; Chemin = (Join-Path $ue4ss "Mods\BPModLoaderMod\Scripts\main.lua") },
    @{ Fichier = "Mods\BPModLoaderMod\enabled.txt"; Chemin = (Join-Path $ue4ss "Mods\BPModLoaderMod\enabled.txt") },
    @{ Fichier = "launch_game.ps1"; Chemin = (Join-Path $ue4ss "launch_game.ps1") },
    @{ Fichier = "Launch-Game.bat"; Chemin = (Join-Path $ue4ss "Launch-Game.bat") }
)
$manquants = @()
foreach ($r in $requis) {
    if (-not (Test-Path $r.Chemin)) { $manquants += $r.Fichier }
}
if ($manquants.Count -gt 0) {
    Write-Host "ERREUR : fichier(s) requis absent(s) du dossier ue4ss :"
    foreach ($m in $manquants) { Write-Host "  - $m" }
    Write-Host "Installe-les, puis relance."
    exit 1
}
$t = $null
try { $t = Get-Content (Join-Path $ue4ss "Mods\BPModLoaderMod\Scripts\main.lua") -Raw -ErrorAction Stop } catch {}
if ($null -eq $t -or -not $t.Contains("dispatch fix 2026-12-12")) {
    Write-Host "ERREUR : le loader n'est pas la v2 (marqueur dispatch fix absent)."
    exit 1
}
$t = $null
try { $t = Get-Content (Join-Path $ue4ss "launch_game.ps1") -Raw -ErrorAction Stop } catch {}
if ($null -eq $t -or -not $t.Contains("PSScriptRoot") -or -not $t.Contains("v2.1")) {
    Write-Host "ERREUR : launch_game.ps1 n'est pas la version ANGLAISE v2.1"
    Write-Host "(portable, chemins derives de PSScriptRoot). Telecharge la"
    Write-Host "v2.1 et remplace ton fichier local, puis relance."
    exit 1
}
$manifestePresent = Test-Path (Join-Path $ue4ss "mods_manifest.csv")
if (-not $manifestePresent) {
    Write-Host "ALERTE : mods_manifest.csv absent du dossier ue4ss."
    Write-Host "Le paquet sera construit SANS manifeste des mods testes."
    Write-Host "Telecharge-le et place-le dans le dossier ue4ss pour l'inclure."
}

# ---------- PHASE 2 : assemblage ----------
if (Test-Path $stageRoot) { Remove-Item $stageRoot -Recurse -Force }
New-Item -ItemType Directory -Path $stage -Force | Out-Null
Copy-Item "$ue4ss\*" $stage -Recurse -Force

# Exclusion du contenu personnel : Mods (sauf loader), logs, rapports, scripts de test
Get-ChildItem (Join-Path $stage "Mods") -Directory -ErrorAction SilentlyContinue | ForEach-Object {
    if ($_.Name -ne "BPModLoaderMod") { Remove-Item $_.FullName -Recurse -Force }
}
foreach ($d in @("rapports_sessions", "mods_coupables", "archives", "crashes")) {
    $p = Join-Path $stage $d
    if (Test-Path $p) { Remove-Item $p -Recurse -Force }
}
Get-ChildItem $stage -Filter "*.log" -ErrorAction SilentlyContinue | Remove-Item -Force
Get-ChildItem $stage -Filter "*.ps1" -ErrorAction SilentlyContinue | Where-Object { $_.Name -ne "launch_game.ps1" } | Remove-Item -Force
Get-ChildItem $stage -Filter "*.bat" -ErrorAction SilentlyContinue | Where-Object { $_.Name -ne "Launch-Game.bat" } | Remove-Item -Force

if ($manifestePresent) {
    Copy-Item (Join-Path $ue4ss "mods_manifest.csv") $stage -Force
}

$readme = @'
=== UE4SS Dawnwalker Preconfigured (v1.0) ===

UE4SS v4.0.0 preconfigured for The Blood of Dawnwalker (Patch 4,
UE 5.5.4, build dw1-pc-271441): official signatures from the
UE4SS-RE repository, official VTableLayout.ini +
MemberVariableLayout.ini, repaired BPModLoaderMod (dispatch fix
2026-12-12), a watchdog game launcher, and a manifest of the
mods tested with this setup.

INSTALLATION:
1. Copy the "ue4ss" folder into:
   <game>\Dawnwalker\Binaries\Win64\
   (the ue4ss folder must end up next to Dawnwalker.exe)
2. ALWAYS start the game through Launch-Game.bat (double-click).
   The black window watches the session, mod by mod, and writes
   a report into ue4ss\rapports_sessions when you are done.
3. Installing mods:
   - Lua mod: ue4ss\Mods\<ModName>\Scripts\main.lua + an EMPTY
     enabled.txt file inside <ModName>
   - pak mod: <game>\Dawnwalker\Content\Paks\~mods\
   - Blueprint mod (pak + config.lua): pak into ~mods, config.lua
     into <game>\Dawnwalker\Content\Paks\LogicMods\<ModName>\
4. Check mods_manifest.csv: list of the mods tested on this
   build, with status and the Nexus link of each mod.

WARNING:
- 3 mods (AncaRearMaskQA, Focus Customizer, HCL_MistFlight)
  crash with UE4SS v4 on this build without a patch. The
  patches are NOT published here (out of respect for the
  authors' work), but they are AVAILABLE ON REQUEST: contact
  me on Nexus.
- The mods in the manifest were tested ON THIS BUILD only.
'@
Set-Content -Path (Join-Path $stage "README.txt") -Value $readme -Encoding UTF8

$credits = @'
=== CREDITS AND LICENSE ===

This package contains UE4SS (https://github.com/UE4SS-RE/RE-UE4SS),
as well as the official Dawnwalker configuration from the UE4SS-RE
repository (signatures, VTableLayout.ini, MemberVariableLayout.ini).

BPModLoaderMod (included, modified) is part of UE4SS. Local
modification "dispatch fix 2026-12-12": the LoadMap post hook is
replaced with InitGameStatePost (workaround for the dispatch bug
described in ticket
https://github.com/UE4SS-RE/RE-UE4SS/issues/1391).

UE4SS is distributed under the MIT license:

MIT License

Copyright (c) 2022 Narknon

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

The mods listed in mods_manifest.csv belong to their respective
authors and are NOT included in this package.
'@
Set-Content -Path (Join-Path $stage "CREDITS-LICENSE.txt") -Value $credits -Encoding UTF8

# ---------- PHASE 3 : verification de l'assemble ----------
$verif = @(
    "UE4SS.dll",
    "dwmapi.dll",
    "UE4SS-settings.ini",
    "UE4SS_Signatures\GUObjectHashTables.lua",
    "VTableLayout.ini",
    "MemberVariableLayout.ini",
    "Mods\BPModLoaderMod\Scripts\main.lua",
    "Mods\BPModLoaderMod\enabled.txt",
    "launch_game.ps1",
    "Launch-Game.bat",
    "README.txt",
    "CREDITS-LICENSE.txt"
)
$absents = @()
foreach ($v in $verif) {
    if (-not (Test-Path (Join-Path $stage $v))) { $absents += $v }
}
if ($absents.Count -gt 0) {
    Write-Host "ERREUR : le paquet assemble est incomplet :"
    foreach ($a in $absents) { Write-Host "  - $a" }
    exit 1
}
$nbFichiers = (Get-ChildItem $stage -Recurse -File).Count
Write-Host "ASSEMBLAGE : $nbFichiers fichier(s) dans le paquet."

# ---------- PHASE 4 : compression ----------
if (Test-Path $zipChemin) { Remove-Item $zipChemin -Force }
Compress-Archive -Path $stage -DestinationPath $zipChemin -Force
if (-not (Test-Path $zipChemin)) {
    Write-Host "ERREUR : la compression a echoue."
    exit 1
}

# ---------- PHASE 5 : rapport ----------
$taille = (Get-Item $zipChemin).Length
$md5 = (Get-FileHash $zipChemin -Algorithm MD5).Hash
Write-Host ""
Write-Host "=================================================="
Write-Host "PAQUET CONSTRUIT : $zipChemin"
Write-Host "Taille : $([int]($taille / 1MB)) Mo ($taille octets)"
Write-Host "MD5 : $md5"
Write-Host "Fichiers : $nbFichiers"
if (-not $manifestePresent) {
    Write-Host "RAPPEL : paquet construit SANS mods_manifest.csv."
}
Write-Host "=================================================="
Write-Host "Prochaine etape : upload sur Nexus + page de description"
Write-Host "(remercie UE4SS-RE, cite le ticket #1391, liste le manifeste)."
