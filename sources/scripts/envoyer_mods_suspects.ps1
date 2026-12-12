# ============================================================
# envoyer_mods_suspects.ps1 v1.0 (12/12/2026)
# Envoie les mods suspects du crash 02:10 vers GitHub
# (depot julien973/glossaires, dossier sources/mods_suspects/)
# pour analyse Lua par Vibe. Token JAMAIS dans ce script :
# il vit dans token_github.txt pose a cote (depot public !).
# Placement : dossier ue4ss, a cote de UE4SS.log et de Mods\.
# Lanceur : Envoyer-Mods-Suspects.bat (double-clic).
# Rejouable : relancer met simplement a jour les fichiers.
# ============================================================

param([string]$Autres = "")

$version = "1.0"
Write-Host ""
Write-Host "envoyer_mods_suspects.ps1 v$version" -ForegroundColor Cyan
Write-Host "Envoi des mods suspects vers GitHub (sources/mods_suspects/)"
Write-Host ""

# TLS 1.2 obligatoire pour l'API GitHub (Windows PowerShell)
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ErrorActionPreference = "Stop"

# --- Token : fichier separe, jamais dans ce script (depot public) ---
$ficToken = Join-Path $PSScriptRoot "token_github.txt"
if (-not (Test-Path -LiteralPath $ficToken)) {
    Write-Host "[ERREUR] token_github.txt introuvable a cote du script." -ForegroundColor Red
    Write-Host "Cree-le avec la commande one-liner fournie par Vibe, puis relance."
    exit 1
}
$token = (Get-Content -LiteralPath $ficToken -Raw).Trim()
if ($token -notlike "github_pat_*") {
    Write-Host "[ERREUR] token_github.txt ne contient pas un token valide (github_pat_...)." -ForegroundColor Red
    exit 1
}

$owner    = "julien973"
$repo     = "glossaires"
$branch   = "main"
$destBase = "sources/mods_suspects"

# --- Mods suspects du crash 02:10 (analyse Lua chirurgicale) ---
$suspects = @(
    "RegionLevels",
    "NoBossBloodRequirement",
    "NoPerkCorruptionRequirement",
    "NoPerkTimeCost"
)
if ($Autres -ne "") {
    $suspects += @($Autres -Split "," | ForEach-Object { $_.Trim() } | Where-Object { $_ -ne "" })
}

# --- Verifications prealables ---
$modsDir = Join-Path $PSScriptRoot "Mods"
if (-not (Test-Path -LiteralPath $modsDir)) {
    Write-Host "[ERREUR] Dossier Mods introuvable : $modsDir" -ForegroundColor Red
    Write-Host "Le script doit etre POSE dans le dossier ue4ss (a cote du dossier Mods)."
    exit 1
}

$headers = @{
    "Authorization" = "Bearer $token"
    "Accept"        = "application/vnd.github+json"
    "User-Agent"    = "envoyer-mods-suspects"
}

try {
    $null = Invoke-RestMethod -Uri "https://api.github.com/repos/$owner/$repo" -Headers $headers -Method Get
} catch {
    Write-Host "[ERREUR] Acces GitHub refuse (token invalide ou revoke ?)." -ForegroundColor Red
    Write-Host $_.Exception.Message
    exit 1
}
Write-Host "Token et acces GitHub : OK"
Write-Host ""

function Convertir-CheminRepo([string]$p) {
    return (($p -Split "/") | ForEach-Object { [Uri]::EscapeDataString($_) }) -Join "/"
}

$envoyes = 0
$echecs  = 0
$absents = 0

foreach ($mod in $suspects) {
    $src = Join-Path $modsDir $mod
    if (-not (Test-Path -LiteralPath $src)) {
        Write-Host "[ABSENT] $mod : pas de dossier de ce nom dans Mods, ignore." -ForegroundColor Yellow
        $absents++
        continue
    }
    $fichiers = @(Get-ChildItem -LiteralPath $src -Recurse -File)
    Write-Host ("=== {0} : {1} fichier(s) ===" -f $mod, $fichiers.Count)
    foreach ($f in $fichiers) {
        $rel  = $f.FullName.Substring($src.Length + 1) -Replace '\\', '/'
        $path = "$destBase/$mod/$rel"
        $api  = "https://api.github.com/repos/$owner/$repo/contents/" + (Convertir-CheminRepo $path)
        if ($f.Length -gt 45MB) {
            Write-Host ("  [SAUTE] {0} : trop gros ({1} Mo)" -f $rel, [math]::Round($f.Length/1MB,1)) -ForegroundColor Yellow
            continue
        }
        $sha = $null
        try {
            $existant = Invoke-RestMethod -Uri ($api + "?ref=" + $branch) -Headers $headers -Method Get
            $sha = $existant.sha
        } catch {
            $sha = $null
        }
        $b64  = [Convert]::ToBase64String([IO.File]::ReadAllBytes($f.FullName))
        $corp = @{ message = "mods suspects : $mod/$rel"; branch = $branch; content = $b64 }
        if ($sha) { $corp.sha = $sha }
        try {
            $null = Invoke-RestMethod -Uri $api -Headers $headers -Method Put -Body (ConvertTo-Json $corp -Depth 4) -ContentType "application/json"
            Write-Host "  OK   $rel"
            $envoyes++
        } catch {
            Write-Host "  [ECHEC] $rel : $($_.Exception.Message)" -ForegroundColor Red
            $echecs++
        }
    }
    Write-Host ""
}

Write-Host ("BILAN : {0} fichier(s) envoye(s), {1} echec(s), {2} dossier(s) absent(s)." -f $envoyes, $echecs, $absents) -ForegroundColor Green
Write-Host "Verification : https://github.com/$owner/$repo/tree/$branch/$destBase"
Write-Host "Ensuite : previens Vibe, il lit les Lua directement sur GitHub."
