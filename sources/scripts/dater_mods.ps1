# ============================================================
# dater_mods.ps1 v1.0 (12/12/2026)
# Date la derniere mise a jour Nexus de chaque mod du
# mods_manifest.csv (colonne nexus_link) via l'API officielle
# Nexus Mods, et ecrit rapport_datation.txt classe du plus
# recent au plus vieux (age en jours).
# Requis : ta cle API Nexus dans nexus_apikey.txt, posee a cote
# de ce script (jamais dans le script, jamais poussee).
# Creation de la cle (gratuite, compte Nexus) :
#   https://www.nexusmods.com/users/myaccount?tab=api
# Placement : dossier ue4ss, AVEC mods_manifest.csv a cote.
# Lanceur : Dater-Mods.bat (double-clic).
# Rejouable : checkpoint dans datation_progress.txt, la
# collecte reprend ou elle s'etait arretee (limite de debit
# de l'API geree proprement, relance quand tu veux).
# ============================================================

$version = "1.0"
$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "dater_mods.ps1 v$version" -ForegroundColor Cyan
Write-Host "Derniere mise a jour Nexus de chaque mod du manifeste"
Write-Host ""

$ue4ss    = $PSScriptRoot
$csvPath  = Join-Path $ue4ss "mods_manifest.csv"
$clefPath = Join-Path $ue4ss "nexus_apikey.txt"
$progress = Join-Path $ue4ss "datation_progress.txt"
$rapport  = Join-Path $ue4ss "rapport_datation.txt"

if (-not (Test-Path -LiteralPath $csvPath)) {
    Write-Host "[ERREUR] mods_manifest.csv introuvable a cote du script." -ForegroundColor Red
    Write-Host "Telecharge-le depuis la page GitHub du depot (sources/scripts/mods_manifest.csv)"
    Write-Host "et pose-le dans le dossier ue4ss, a cote de ce script."
    exit 1
}
if (-not (Test-Path -LiteralPath $clefPath)) {
    Write-Host "[ERREUR] nexus_apikey.txt introuvable a cote du script." -ForegroundColor Red
    Write-Host "Cree ta cle API gratuite sur Nexus (mon compte, onglet Personal API Key),"
    Write-Host "puis cree le fichier avec cette commande (a coller telle quelle) :"
    Write-Host ""
    Write-Host ('  Set-Content -Path nexus_apikey.txt -Value "TA_CLE_API" -Encoding ASCII')
    Write-Host ""
    Write-Host "(remplace TA_CLE_API par ta cle, garde les guillemets)"
    exit 1
}
$clef = (Get-Content -LiteralPath $clefPath -Raw).Trim()
if ($clef.Length -lt 10) {
    Write-Host "[ERREUR] la cle dans nexus_apikey.txt semble vide ou trop courte." -ForegroundColor Red
    exit 1
}

# Lecture du manifeste : nom + ID Nexus extrait du lien
$mods = @()
foreach ($ligne in (Get-Content -LiteralPath $csvPath)) {
    if ($ligne -match '^([^,]+),([^,]*),(https://www\.nexusmods\.com/thebloodofdawnwalker/mods/(\d+)),') {
        $mods += @{ nom = $Matches[1]; id = [int]$Matches[4] }
    }
}
if ($mods.Count -eq 0) {
    Write-Host "[ERREUR] aucune ligne avec lien Nexus trouvee dans mods_manifest.csv." -ForegroundColor Red
    exit 1
}
Write-Host ("Mods a dater : {0}" -f $mods.Count)

# Checkpoint : mods deja dates lors des runs precedents
$dejaDates = @{}
if (Test-Path -LiteralPath $progress) {
    foreach ($ligne in (Get-Content -LiteralPath $progress)) {
        if ($ligne -match '^(\d+)\|(\d+)\|(.*)$') {
            $dejaDates[[int]$Matches[1]] = @{ epoch = [long]$Matches[2]; date = $Matches[3] }
        }
    }
}
Write-Host ("Deja dates (runs precedents) : {0}" -f $dejaDates.Count)

$domaine = "thebloodofdawnwalker"
$headers = @{ apikey = $clef }
$restants = @($mods | Where-Object { -not $dejaDates.ContainsKey($_.id) })

if ($restants.Count -gt 0) {
    # Test de la cle sur le premier mod non date (1 requete, arret si refus)
    $essai = $restants[0]
    Write-Host ("Test de la cle sur {0} (mods/{1})..." -f $essai.nom, $essai.id)
    $rep = $null
    try {
        $rep = Invoke-RestMethod -Uri ("https://api.nexusmods.com/v1/games/{0}/mods/{1}.json" -f $domaine, $essai.id) -Headers $headers -TimeoutSec 30
    } catch {
        Write-Host ("[ERREUR] l'API a refuse l'appel : {0}" -f $_.Exception.Message) -ForegroundColor Red
        Write-Host "Verifie ta cle (nexus_apikey.txt) et ta connexion, puis relance."
        exit 1
    }
    $epoch = [long]$rep.updated
    $d = (Get-Date "1970-01-01 00:00:00").AddSeconds($epoch)
    $dejaDates[$essai.id] = @{ epoch = $epoch; date = $d.ToString("yyyy-MM-dd HH:mm") }
    ("{0}|{1}|{2}" -f $essai.id, $epoch, $dejaDates[$essai.id].date) | Add-Content -LiteralPath $progress -Encoding ASCII
    Write-Host ("  OK : cle valide, {0} mis a jour le {1}" -f $rep.name, $dejaDates[$essai.id].date) -ForegroundColor Green

    # Boucle : un mod par requete, checkpoint a chaque succes, arret propre sur limite
    foreach ($m in $restants) {
        if ($dejaDates.ContainsKey($m.id)) { continue }
        Start-Sleep -Milliseconds 600
        try {
            $rep = Invoke-RestMethod -Uri ("https://api.nexusmods.com/v1/games/{0}/mods/{1}.json" -f $domaine, $m.id) -Headers $headers -TimeoutSec 30
            $epoch = [long]$rep.updated
            $d = (Get-Date "1970-01-01 00:00:00").AddSeconds($epoch)
            $dejaDates[$m.id] = @{ epoch = $epoch; date = $d.ToString("yyyy-MM-dd HH:mm") }
            ("{0}|{1}|{2}" -f $m.id, $epoch, $dejaDates[$m.id].date) | Add-Content -LiteralPath $progress -Encoding ASCII
            Write-Host ("  {0} : {1}" -f $m.nom, $dejaDates[$m.id].date)
        } catch {
            $msg = $_.Exception.Message
            if ($msg -match "429|too many|rate") {
                Write-Host "[LIMITE] l'API a atteint sa limite de debit. Arret propre." -ForegroundColor Yellow
                Write-Host "Relance Dater-Mods.bat plus tard (ou demain) : la collecte reprendra toute seule."
                break
            }
            Write-Host ("  [ECHEC] {0} : {1} (passe au suivant)" -f $m.nom, $msg) -ForegroundColor Yellow
        }
    }
}

# Rapport : classe du plus recent au plus vieux
$culture = [Globalization.CultureInfo]::InvariantCulture
$lignes = @()
foreach ($m in $mods) {
    if ($dejaDates.ContainsKey($m.id)) {
        $info = $dejaDates[$m.id]
        $maj = [datetime]::ParseExact($info.date, "yyyy-MM-dd HH:mm", $culture)
        $age = [int]((Get-Date) - $maj).TotalDays
        $lignes += @{ nom = $m.nom; id = $m.id; date = $info.date; epoch = $info.epoch; age = $age }
    }
}
$tries = @($lignes | Sort-Object epoch -Descending)
$rap = @()
$rap += "RAPPORT DE DATATION NEXUS - dater_mods.ps1 v$version"
$rap += ("Genere le : {0}" -f (Get-Date).ToString("yyyy-MM-dd HH:mm"))
$rap += ("Mods dates : {0} / {1} (les autres attendent les prochains runs si limite de debit)" -f $tries.Count, $mods.Count)
$rap += ""
$rap += "Classe du PLUS RECENT au PLUS VIEUX (age en jours) :"
$rap += ""
foreach ($l in $tries) {
    $rap += ("{0,5} jours | {1} | mods/{2} | {3}" -f $l.age, $l.date, $l.id, $l.nom)
}
$rap += ""
$rap += "Mods pas encore dates :"
$rap += ""
foreach ($m in $mods) {
    if (-not $dejaDates.ContainsKey($m.id)) { $rap += ("  - {0} (mods/{1})" -f $m.nom, $m.id) }
}
[IO.File]::WriteAllLines($rapport, $rap)
Write-Host ""
Write-Host ("BILAN : {0}/{1} mods dates, rapport ecrit : rapport_datation.txt" -f $tries.Count, $mods.Count) -ForegroundColor Green
if ($dejaDates.Count -lt $mods.Count) {
    Write-Host "Relance plus tard pour completer (checkpoint conserve)." -ForegroundColor Yellow
} else {
    Write-Host "Collecte complete." -ForegroundColor Green
}
