# ============================================================
# dater_mods.ps1 v1.6 (12/12/2026)
# PHASE 1 : date la derniere mise a jour Nexus de chaque mod
#   du mods_manifest.csv via l'API officielle Nexus.
# PHASE 2 : INVESTIGATION COMMUNAUTE via l'API GraphQL v2 de
#   Nexus (api.nexusmods.com/v2/graphql, meme cle API que la
#   phase 1). Historique : v1.1 appelait posts.json (endpoint
#   inexistant -> 404), v1.4 scrapait la page web (bloquee par
#   la protection anti-robot -> 403), v1.5 sondait la route
#   GraphQL (ouverte : le serveur valide les champs du filtre
#   un par un, modId n'existe pas dans CommentsSearchFilter).
#   v1.6 : parsing manuel des reponses (Invoke-WebRequest +
#   ConvertFrom-Json, Invoke-RestMethod etouffait sur les
#   introspections), corps des erreurs HTTP sauvegarde, erreurs
#   GraphQL listees dans graphql_diagnostic.txt. Si le test de
#   recherche par mod reussit, la collecte complete des 58 mods
#   se lance dans le meme run ; sinon le diagnostic dit quoi
#   partager pour la v1.7.
# ORGANISATION : tous les fichiers de travail (checkpoints,
#   rapports, modeles, diagnostics) sont ranges dans le
#   dossier dater_mods_travail\ cree a cote du script (les
#   anciens fichiers a la racine sont deplaces automatiquement
#   au 1er run, rien n'est perdu). Restent a la racine :
#   mods_manifest.csv, nexus_apikey.txt, token_github.txt.
# Rapports : rapport_datation.txt (classe du plus recent au
#   plus vieux) + rapport_investigation.txt (groupe par
#   verdict : RETIRE / ATTENTION / OK / SILENCIEUX).
# v1.1 : FIX du bug 1970 (le champ de date de l'API n'etait
#   pas trouve -> epoch 0) : lecture defensive multi-champs,
#   epochs 0 du checkpoint ignores, fichier de diagnostic
#   api_reponse_modele.json si la structure est inattendue.
# Requis : ta cle API Nexus dans nexus_apikey.txt, posee a
# cote de ce script (jamais dans le script, jamais poussee).
# Placement : dossier ue4ss, AVEC mods_manifest.csv a cote.
# Lanceur : Dater-Mods.bat (double-clic).
# MISE A JOUR DU MANIFESTE : en fin de run, le CSV local
# (mods_manifest.csv) recoit 2 colonnes en fin de ligne :
#   nexus_updated (date de derniere mise a jour Nexus)
#   community (verdict indicatif RETIRE/ATTENTION/OK/SILENCIEUX)
# La version GitHub du manifeste est mise a jour AUTOMATIQUEMENT
#   si token_github.txt est pose a cote du script (ton PAT
#   fine-grained du depot glossaires, permission Contents RW) :
#   le CSV enrichi est pousse vers julien973/glossaires
#   (sources/scripts/mods_manifest.csv, v1.5) et la ligne du
#   registre VERSIONS.md est mise a jour (taille + md5).
#   Sans token_github.txt, le push est saute sans erreur.
# Rejouable : checkpoints datation_progress.txt et
# investigation_progress.txt, la collecte reprend ou elle
# s'etait arretee (limite de debit geree proprement).
# ============================================================

$version = "1.6"
$ErrorActionPreference = "Stop"

Write-Host ""
Write-Host "dater_mods.ps1 v$version" -ForegroundColor Cyan
Write-Host "Datation + investigation communaute des mods du manifeste"
Write-Host ""

$ue4ss    = $PSScriptRoot
$travail  = Join-Path $ue4ss "dater_mods_travail"
if (-not (Test-Path -LiteralPath $travail)) {
    New-Item -ItemType Directory -Path $travail | Out-Null
    Write-Host "Dossier de travail cree : dater_mods_travail"
}
foreach ($nomF in @("datation_progress.txt", "rapport_datation.txt", "investigation_progress.txt", "rapport_investigation.txt", "api_reponse_modele.json", "graphql_schema_query.json", "graphql_schema_mod.json", "graphql_schema_filtre.json", "graphql_test_search.json", "graphql_diagnostic.txt")) {
    $ancienF = Join-Path $ue4ss $nomF
    if (Test-Path -LiteralPath $ancienF) {
        Move-Item -LiteralPath $ancienF -Destination $travail -Force
        Write-Host ("Fichier deplace vers dater_mods_travail : {0}" -f $nomF)
    }
}
$csvPath  = Join-Path $ue4ss "mods_manifest.csv"
$clefPath = Join-Path $ue4ss "nexus_apikey.txt"
$progress = Join-Path $travail "datation_progress.txt"
$rapport  = Join-Path $travail "rapport_datation.txt"
$invProg  = Join-Path $travail "investigation_progress.txt"
$rapportInv = Join-Path $travail "rapport_investigation.txt"
$modeleRep = Join-Path $travail "api_reponse_modele.json"
$tokenGitPath = Join-Path $ue4ss "token_github.txt"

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
Write-Host ("Mods a traiter : {0}" -f $mods.Count)

$domaine = "thebloodofdawnwalker"
$headers = @{ apikey = $clef }

# Extrait l'epoch de derniere mise a jour d'une reponse API,
# en essayant plusieurs noms de champs (structure defensive).
# Renvoie -1 si aucun champ exploitable.
function Get-EpochMaj($rep) {
    if ($rep -is [System.Array]) { if ($rep.Count -gt 0) { $rep = $rep[0] } else { return -1 } }
    foreach ($champ in @("updated", "last_updated", "updated_at", "updated_timestamp")) {
        if ($rep.PSObject.Properties.Name -contains $champ) {
            $v = $rep.$champ
            if ($null -ne $v) {
                $e = 0
                if ($v -is [long] -or $v -is [int] -or $v -is [double] -or $v -is [string]) { $e = [long]$v }
                if ($e -gt 1000000000) { return $e }
            }
        }
    }
    return -1
}

# Extrait le statut du mod (retire ou non) d'une reponse API.
function Get-StatutMod($rep) {
    if ($rep -is [System.Array]) { if ($rep.Count -gt 0) { $rep = $rep[0] } else { return "?" } }
    foreach ($champ in @("mod_status", "status")) {
        if ($rep.PSObject.Properties.Name -contains $champ) { return [string]$rep.$champ }
    }
    return "?"
}

# ---------- PHASE 1 : datation ----------
Write-Host ""
Write-Host "=== PHASE 1 : datation ===" -ForegroundColor Cyan

$dejaDates = @{}
if (Test-Path -LiteralPath $progress) {
    foreach ($ligne in (Get-Content -LiteralPath $progress)) {
        $ep = 0; $dt = ""; $st = "?"
        if ($ligne -match '^(\d+)\|(\d+)\|([^|]+)\|(.*)$') {
            $ep = [long]$Matches[2]; $dt = $Matches[3]; $st = $Matches[4]
        } elseif ($ligne -match '^(\d+)\|(\d+)\|([^|]+)$') {
            $ep = [long]$Matches[2]; $dt = $Matches[3]
        }
        if ($ep -gt 1000000000 -and $dt) {
            $dejaDates[[int]$Matches[1]] = @{ epoch = $ep; date = $dt; statut = $st }
        }
    }
}
Write-Host ("Deja dates (runs precedents) : {0}" -f $dejaDates.Count)

$restants = @($mods | Where-Object { -not $dejaDates.ContainsKey($_.id) })
$limiteAtteinte = $false
$modeleEcrit = $false

if ($restants.Count -gt 0) {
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
    $epoch = Get-EpochMaj $rep
    if ($epoch -lt 0) {
        Write-Host "[ATTENTION] champ de date introuvable dans la reponse API." -ForegroundColor Yellow
        if (-not $modeleEcrit) {
            $rep | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $modeleRep -Encoding UTF8
            $modeleEcrit = $true
            Write-Host ("Reponse brute ecrite dans dater_mods_travail\api_reponse_modele.json : PARTAGE-LE moi pour corriger le script.")
        }
    } else {
        $d = (Get-Date "1970-01-01 00:00:00").AddSeconds($epoch)
        $statut = Get-StatutMod $rep
        $dejaDates[$essai.id] = @{ epoch = $epoch; date = $d.ToString("yyyy-MM-dd HH:mm"); statut = $statut }
        ("{0}|{1}|{2}|{3}" -f $essai.id, $epoch, $dejaDates[$essai.id].date, $statut) | Add-Content -LiteralPath $progress -Encoding ASCII
        Write-Host ("  OK : cle valide, {0} mis a jour le {1}" -f $essai.nom, $dejaDates[$essai.id].date) -ForegroundColor Green
    }

    foreach ($m in $restants) {
        if ($m.id -eq $essai.id) { continue }
        if ($dejaDates.ContainsKey($m.id)) { continue }
        Start-Sleep -Milliseconds 600
        try {
            $rep = Invoke-RestMethod -Uri ("https://api.nexusmods.com/v1/games/{0}/mods/{1}.json" -f $domaine, $m.id) -Headers $headers -TimeoutSec 30
            $epoch = Get-EpochMaj $rep
            if ($epoch -lt 0) {
                Write-Host ("  [ECHEC] {0} : champ de date introuvable (passe au suivant)" -f $m.nom) -ForegroundColor Yellow
                continue
            }
            $d = (Get-Date "1970-01-01 00:00:00").AddSeconds($epoch)
            $statut = Get-StatutMod $rep
            $dejaDates[$m.id] = @{ epoch = $epoch; date = $d.ToString("yyyy-MM-dd HH:mm"); statut = $statut }
            ("{0}|{1}|{2}|{3}" -f $m.id, $epoch, $dejaDates[$m.id].date, $statut) | Add-Content -LiteralPath $progress -Encoding ASCII
            Write-Host ("  {0} : {1}" -f $m.nom, $dejaDates[$m.id].date)
        } catch {
            $msg = $_.Exception.Message
            if ($msg -match "429|too many|rate") {
                Write-Host "[LIMITE] l'API a atteint sa limite de debit. Arret propre." -ForegroundColor Yellow
                Write-Host "Relance plus tard : la collecte reprendra toute seule."
                $limiteAtteinte = $true
                break
            }
            Write-Host ("  [ECHEC] {0} : {1} (passe au suivant)" -f $m.nom, $msg) -ForegroundColor Yellow
        }
    }
}

# Rapport de datation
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
$rap += ("Mods dates : {0} / {1}" -f $tries.Count, $mods.Count)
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
Write-Host ("PHASE 1 : {0}/{1} mods dates, rapport : rapport_datation.txt" -f $tries.Count, $mods.Count) -ForegroundColor Green

# ---------- PHASE 2 : investigation communaute ----------
$invData = @{}
if (Test-Path -LiteralPath $invProg) {
    foreach ($ligne in (Get-Content -LiteralPath $invProg -Encoding UTF8)) {
        $f = $ligne -split '\|', 7
        if ($f.Count -ge 6 -and $f[0] -match '^\d+$') {
            $exts = @()
            if ($f.Count -ge 7 -and $f[6]) { $exts = @($f[6] -split ' @@ ') }
            $invData[[int]$f[0]] = @{ verdict = $f[1]; statut = $f[2]; nb = [int]$f[3]; dernier = [long]$f[4]; signaux = [int]$f[5]; extraits = $exts }
        }
    }
}
Write-Host ""
Write-Host "=== PHASE 2 : investigation communaute (mode SONDE) ===" -ForegroundColor Cyan
Write-Host ("Deja investigates (runs precedents) : {0}" -f $invData.Count)

$pannes = @("crash", "broken", "not working", "doesn't work", "doesnt work", "stopped working", "no longer works", "outdated", "error", "bug", "plante", "plantage", "ne marche plus", "cass")

if (-not $limiteAtteinte) {
    $mTest = $mods[0]
    Write-Host ("Mode sonde : tests sur {0} (mods/{1})" -f $mTest.nom, $mTest.id)
    $gqlUrl = "https://api.nexusmods.com/v2/graphql"
    $fQuery = Join-Path $travail "graphql_schema_query.json"
    $fMod = Join-Path $travail "graphql_schema_mod.json"
    $fFiltre = Join-Path $travail "graphql_schema_filtre.json"
    $fTest = Join-Path $travail "graphql_test_search.json"

    function Invoke-GqlPost {
        param($query, $variables)
        $corps = @{ query = $query; variables = $variables } | ConvertTo-Json -Depth 6
        try {
            $repW = Invoke-WebRequest -Uri $gqlUrl -Method Post -Headers $headers -ContentType "application/json" -Body $corps -TimeoutSec 30 -UseBasicParsing
            $brute = [string]$repW.Content
            $rep = $null
            try { $rep = $brute | ConvertFrom-Json } catch {}
            return @{ rep = $rep; brute = $brute; erreurHttp = $null }
        } catch {
            $bruteErr = ""
            try {
                $respErr = $_.Exception.Response
                if ($respErr -and $respErr.GetResponseStream()) {
                    $lecteur = New-Object IO.StreamReader($respErr.GetResponseStream())
                    $bruteErr = $lecteur.ReadToEnd()
                }
            } catch {}
            return @{ rep = $null; brute = $bruteErr; erreurHttp = $_.Exception.Message }
        }
    }

    function Invoke-GqlSonde {
        param($nom, $query, $variables, $fichier)
        $r = Invoke-GqlPost $query $variables
        if ($r.brute) { [IO.File]::WriteAllText($fichier, $r.brute) }
        if ($r.erreurHttp) {
            $detail = $r.erreurHttp
            if ($r.brute) { $detail = $detail + " (corps sauvegarde dans " + (Split-Path $fichier -Leaf) + ")" }
            Write-Host ("  [SONDE] {0} : ECHEC HTTP : {1}" -f $nom, $detail) -ForegroundColor Red
            return $null
        }
        $rep = $r.rep
        if (-not $rep) {
            Write-Host ("  [SONDE] {0} : reponse non parsable (voir {1})" -f $nom, (Split-Path $fichier -Leaf)) -ForegroundColor Yellow
            return $null
        }
        if ($rep.PSObject.Properties.Name -contains "errors") {
            $msgs = @()
            foreach ($er in $rep.errors) { $msgs += [string]$er.message }
            Write-Host ("  [SONDE] {0} : erreurs GraphQL : {1}" -f $nom, ($msgs -join " / ")) -ForegroundColor Yellow
            return $rep
        }
        Write-Host ("  [SONDE] {0} : OK (voir {1})" -f $nom, (Split-Path $fichier -Leaf)) -ForegroundColor Green
        return $rep
    }

    $repQuery = Invoke-GqlSonde "Champs racine (Query)" '{ __type(name: "Query") { fields { name } } }' $null $fQuery
    $repMod = Invoke-GqlSonde "Champs du type Mod" '{ __type(name: "Mod") { fields { name } } }' $null $fMod
    $repFiltre = Invoke-GqlSonde "Champs du filtre CommentsSearchFilter" '{ __type(name: "CommentsSearchFilter") { inputFields { name } } }' $null $fFiltre

    $champMod = "modId"
    $nomsFiltre = @()
    if ($repFiltre -and $repFiltre.data.__type.inputFields) {
        foreach ($ch in $repFiltre.data.__type.inputFields) { $nomsFiltre += [string]$ch.name }
        foreach ($n in $nomsFiltre) { if ($n -match "mod") { $champMod = $n; break } }
    }

    $qSearch = 'query SearchComments($filter: CommentsSearchFilter, $sort: [CommentsSearchSort!], $first: Int) { searchComments(filter: $filter, sort: $sort, first: $first) { totalCount nodes { id body createdAt } } }'
    $vSearch = @{ filter = @{ $champMod = @(@{ value = [string]$mTest.id; op = "EQUALS" }) }; first = 20 }
    $repSearch = Invoke-GqlSonde ("Recherche de commentaires (filtre " + $champMod + ")") $qSearch $vSearch $fTest

    $diag = @()
    $diag += "DIAGNOSTIC GRAPHQL v2 - dater_mods.ps1 v" + $version
    $diag += ("Genere le : {0}" -f (Get-Date).ToString("yyyy-MM-dd HH:mm"))
    $diag += ("Mod test : {0} (mods/{1})" -f $mTest.nom, $mTest.id)
    $diag += ""
    $diag += "1. Champs racine (Query) :"
    if ($repQuery -and $repQuery.data.__type.fields) {
        foreach ($ch in $repQuery.data.__type.fields) { $diag += ("   - " + $ch.name) }
    } elseif ($repQuery -and ($repQuery.PSObject.Properties.Name -contains "errors")) {
        foreach ($er in $repQuery.errors) { $diag += ("   ERREUR : " + [string]$er.message) }
    } else {
        $diag += "   (echec HTTP ou reponse vide : voir graphql_schema_query.json)"
    }
    $diag += ""
    $diag += "2. Champs du type Mod contenant comment/post/thread :"
    $trouves = 0
    if ($repMod -and $repMod.data.__type.fields) {
        foreach ($ch in $repMod.data.__type.fields) {
            if ($ch.name -match "comment|post|thread") { $diag += ("   - " + $ch.name); $trouves++ }
        }
    } elseif ($repMod -and ($repMod.PSObject.Properties.Name -contains "errors")) {
        foreach ($er in $repMod.errors) { $diag += ("   ERREUR : " + [string]$er.message) }
        $trouves = -1
    }
    if ($trouves -eq 0) { $diag += "   (aucun champ de ce type trouve : voir graphql_schema_mod.json)" }
    $diag += ""
    $diag += "3. Champs du filtre CommentsSearchFilter :"
    if ($nomsFiltre.Count -gt 0) {
        foreach ($n in $nomsFiltre) { $diag += ("   - " + $n) }
    } elseif ($repFiltre -and ($repFiltre.PSObject.Properties.Name -contains "errors")) {
        foreach ($er in $repFiltre.errors) { $diag += ("   ERREUR : " + [string]$er.message) }
    } else {
        $diag += "   (echec HTTP ou reponse vide : voir graphql_schema_filtre.json)"
    }
    $diag += ""
    $diag += ("4. Recherche de commentaires par mod (champ " + $champMod + ") :")
    if ($repSearch) {
        if ($repSearch.PSObject.Properties.Name -contains "errors") {
            foreach ($er in $repSearch.errors) { $diag += ("   ERREUR : " + [string]$er.message) }
            $diag += "   (reponse brute : graphql_test_search.json)"
        } elseif ($repSearch.data.searchComments) {
            $tc = $repSearch.data.searchComments.totalCount
            $nn = 0
            if ($repSearch.data.searchComments.nodes) { $nn = @($repSearch.data.searchComments.nodes).Count }
            $diag += ("   OK : totalCount=" + $tc + ", " + $nn + " commentaire(s) recupere(s)")
        } else {
            $diag += "   Reponse sans donnees searchComments (voir graphql_test_search.json)"
        }
    } else {
        $diag += "   ECHEC HTTP (voir message dans la console)"
    }
    $diag += ""
    [IO.File]::WriteAllLines((Join-Path $travail "graphql_diagnostic.txt"), $diag)
    Write-Host ""
    Write-Host "Diagnostic GraphQL ecrit : dater_mods_travail\graphql_diagnostic.txt" -ForegroundColor Cyan

    $routeOk = $false
    if ($repSearch -and ($repSearch.PSObject.Properties.Name -contains "data") -and $repSearch.data.searchComments) { $routeOk = $true }
    if (-not $routeOk) {
        Write-Host "Route GraphQL non valide : pas de collecte ce run." -ForegroundColor Yellow
        Write-Host "PARTAGE-MOI dater_mods_travail\graphql_diagnostic.txt pour la v1.7."
    } else {
        Write-Host "Route GraphQL valide : collecte des commentaires de tous les mods."
        $invRestants = @($mods | Where-Object { -not $invData.ContainsKey($_.id) })
        foreach ($m in $invRestants) {
            Start-Sleep -Milliseconds 600
            $rM = Invoke-GqlPost $qSearch @{ filter = @{ $champMod = @(@{ value = [string]$m.id; op = "EQUALS" }) }; first = 20 }
            if ($rM.erreurHttp) {
                if ($rM.erreurHttp -match "429|too many|rate") {
                    Write-Host "[LIMITE] limite de debit GraphQL atteinte. Arret propre." -ForegroundColor Yellow
                    Write-Host "Relance plus tard : la collecte reprendra toute seule."
                    $limiteAtteinte = $true
                    break
                }
                Write-Host ("  [ECHEC] {0} : {1} (reessaie au prochain run)" -f $m.nom, $rM.erreurHttp) -ForegroundColor Yellow
                continue
            }
            $repM = $rM.rep
            if (-not $repM -or ($repM.PSObject.Properties.Name -contains "errors") -or (-not $repM.data.searchComments)) {
                Write-Host ("  [ECHEC] {0} : reponse inattendue (reessaie au prochain run)" -f $m.nom) -ForegroundColor Yellow
                continue
            }
            $noeuds = @()
            if ($repM.data.searchComments.nodes) { $noeuds = @($repM.data.searchComments.nodes) }
            $nb = 0
            if ($repM.data.searchComments.totalCount) { $nb = [int]$repM.data.searchComments.totalCount }
            if ($nb -eq 0) { $nb = $noeuds.Count }
            $signaux = 0
            $extraits = @()
            $dernierEpoch = 0
            foreach ($p in $noeuds) {
                $corps = [string]$p.body
                $ep = 0
                try {
                    $ts = (Get-Date ([string]$p.createdAt)).ToUniversalTime() - (Get-Date "1970-01-01")
                    $ep = [long]$ts.TotalSeconds
                } catch { $ep = 0 }
                if ($ep -gt $dernierEpoch) { $dernierEpoch = $ep }
                $low = $corps.ToLower()
                $hit = $false
                foreach ($mot in $pannes) { if ($low.Contains($mot)) { $hit = $true; break } }
                if ($hit) {
                    $signaux++
                    if ($extraits.Count -lt 5) {
                        $court = $corps -replace "\s+", " "
                        if ($court.Length -gt 120) { $court = $court.Substring(0, 120) }
                        $dp = ""
                        if ($ep -gt 1000000000) { $dp = (Get-Date "1970-01-01 00:00:00").AddSeconds($ep).ToString("yyyy-MM-dd") }
                        $extraits += ("[{0}] {1}" -f $dp, $court)
                    }
                }
            }
            $statut = "?"
            if ($dejaDates.ContainsKey($m.id)) { $statut = $dejaDates[$m.id].statut }
            $verdict = "OK"
            if ($statut -match "removed|hidden|deleted") { $verdict = "RETIRE" }
            elseif ($signaux -ge 2) { $verdict = "ATTENTION" }
            elseif ($nb -eq 0) { $verdict = "SILENCIEUX" }
            $invData[$m.id] = @{ verdict = $verdict; statut = $statut; nb = $nb; dernier = $dernierEpoch; signaux = $signaux; extraits = $extraits }
            ("{0}|{1}|{2}|{3}|{4}|{5}|{6}" -f $m.id, $verdict, $statut, $nb, $dernierEpoch, $signaux, ($extraits -join " @@ ")) | Add-Content -LiteralPath $invProg -Encoding UTF8
            Write-Host ("  {0} : {1} commentaire(s), {2} signal(s), verdict {3}" -f $m.nom, $nb, $signaux, $verdict)
        }
    }
}

# Rapport d'investigation, groupe par verdict
function Bloc-Mod($m, $info) {
    $b = @()
    $b += ("=== {0} (mods/{1}) ===" -f $m.nom, $m.id)
    $majTxt = "?"
    if ($dejaDates.ContainsKey($m.id)) { $majTxt = $dejaDates[$m.id].date }
    $b += ("Derniere mise a jour Nexus : {0}" -f $majTxt)
    $b += ("Statut du mod : {0}" -f $info.statut)
    $b += ("Commentaires trouves (recherche GraphQL) : {0}" -f $info.nb)
    if ($info.dernier -gt 1000000000) {
        $dp = (Get-Date "1970-01-01 00:00:00").AddSeconds($info.dernier)
        $ageJ = [int]((Get-Date) - $dp).TotalDays
        $b += ("Dernier post : {0} (il y a {1} jours)" -f $dp.ToString("yyyy-MM-dd"), $ageJ)
    }
    $b += ("Signaux de panne dans les commentaires lus : {0}" -f $info.signaux)
    foreach ($e in $info.extraits) { $b += ("  - {0}" -f $e) }
    $b += ""
    return $b
}

$rapInv = @()
$rapInv += "RAPPORT D'INVESTIGATION COMMUNAUTE - dater_mods.ps1 v$version"
$rapInv += ("Genere le : {0}" -f (Get-Date).ToString("yyyy-MM-dd HH:mm"))
$rapInv += ("Source : commentaires via API GraphQL v2 + statut du mod (API v1)")
$rapInv += "Verdicts INDICATIFS : lis les extraits avant de juger."
$rapInv += ("Investigations : {0} / {1}" -f $invData.Count, $mods.Count)
$rapInv += ""
foreach ($verdictCourant in @("RETIRE", "ATTENTION", "OK", "SILENCIEUX")) {
    $concernes = @($mods | Where-Object { $invData.ContainsKey($_.id) -and $invData[$_.id].verdict -eq $verdictCourant })
    if ($concernes.Count -eq 0) { continue }
    $rapInv += ("--- VERDICT : {0} ({1} mod(s)) ---" -f $verdictCourant, $concernes.Count)
    $rapInv += ""
    foreach ($m in $concernes) { $rapInv += Bloc-Mod $m $invData[$m.id] }
}
$rapInv += "--- PAS ENCORE INVESTIGUES ---"
$rapInv += ""
foreach ($m in $mods) {
    if (-not $invData.ContainsKey($m.id)) { $rapInv += ("  - {0} (mods/{1})" -f $m.nom, $m.id) }
}
[IO.File]::WriteAllLines($rapportInv, $rapInv)
Write-Host ""
Write-Host ("PHASE 2 : {0}/{1} mods investigates, rapport : rapport_investigation.txt" -f $invData.Count, $mods.Count) -ForegroundColor Green

# ---------- MISE A JOUR DU MANIFESTE LOCAL ----------
Write-Host ""
Write-Host "=== Mise a jour du manifeste local ===" -ForegroundColor Cyan
$brut = [IO.File]::ReadAllText($csvPath)
$crlfS = [string][char]13 + [string][char]10
$lfS = [string][char]10
$sep = $lfS
if ($brut.Contains($crlfS)) { $sep = $crlfS }
$lignesCsv = @(Get-Content -LiteralPath $csvPath)
if ($lignesCsv.Count -gt 0) {
    $headerEnrichi = ($lignesCsv[0] -match 'nexus_updated')
    $modifies = 0
    $outCsv = for ($i = 0; $i -lt $lignesCsv.Count; $i++) {
        $l = $lignesCsv[$i]
        if ($i -eq 0) {
            if ($headerEnrichi) { $l } else { ($l + ",nexus_updated,community") }
            continue
        }
        if (-not $l) { $l; continue }
        $f = $null
        if ($headerEnrichi) { $f = @($l -split ',', 7) } else { $f = @($l -split ',', 5) }
        if ($f.Count -lt 5) { $l; continue }
        if ($f[2] -notmatch '/mods/(\d+)$') { $l; continue }
        $idM = [int]$Matches[1]
        $dM = ""
        if ($dejaDates.ContainsKey($idM)) {
            $dM = $dejaDates[$idM].date
            if ($dM.Length -ge 10) { $dM = $dM.Substring(0, 10) }
        }
        $vM = ""
        if ($invData.ContainsKey($idM)) { $vM = $invData[$idM].verdict }
        if (-not $headerEnrichi) {
            ($l + "," + $dM + "," + $vM)
        } else {
            $f[5] = $dM
            $f[6] = $vM
            ($f -join ",")
        }
        $modifies++
    }
    $nouveauCsv = (@($outCsv) -join $sep)
    if ($brut.EndsWith($sep)) { $nouveauCsv += $sep }
    [IO.File]::WriteAllText($csvPath, $nouveauCsv)
    Write-Host ("Manifeste local mis a jour : {0} ligne(s) de mods, colonnes nexus_updated + community." -f $modifies)
    Write-Host "Colonnes vides = mod pas encore date ou investigue : un re-run les complete."
}

# ---------- MISE A JOUR DU MANIFESTE GITHUB ----------
if (-not (Test-Path -LiteralPath $tokenGitPath)) {
    Write-Host ""
    Write-Host "token_github.txt introuvable : le manifeste GitHub ne sera pas mis a jour." -ForegroundColor Yellow
    Write-Host "Pose ton token GitHub (PAT fine-grained du depot glossaires) dans"
    Write-Host "token_github.txt a cote du script pour activer le push automatique."
    Write-Host "Le CSV local reste enrichi : rien n'est perdu."
} else {
    $ghToken = (Get-Content -LiteralPath $tokenGitPath -Raw).Trim()
    if (-not $ghToken) {
        Write-Host ""
        Write-Host "token_github.txt est vide : push GitHub saute." -ForegroundColor Yellow
    } else {
        Write-Host ""
        Write-Host "=== Mise a jour du manifeste GitHub ===" -ForegroundColor Cyan
        $ghHeaders = @{ "Authorization" = "token " + $ghToken; "User-Agent" = "dater-mods-script"; "Accept" = "application/vnd.github+json" }
        $ghApi = "https://api.github.com/repos/julien973/glossaires/contents/"
        $ghCheminCsv = "sources/scripts/mods_manifest.csv"
        $tailleCsv = (Get-Item -LiteralPath $csvPath).Length
        $md5Csv = (Get-FileHash -LiteralPath $csvPath -Algorithm MD5).Hash.ToLower()
        try {
            $metaCsv = Invoke-RestMethod -Uri ($ghApi + $ghCheminCsv + "?ref=main") -Headers $ghHeaders -TimeoutSec 30
            $b64Local = [Convert]::ToBase64String([IO.File]::ReadAllBytes($csvPath))
            $b64Distant = $metaCsv.content -replace [string][char]10, ""
            if ($b64Local -eq $b64Distant) {
                Write-Host "Manifeste GitHub deja a jour : rien a pousser." -ForegroundColor Green
            } else {
                $corpsCsv = @{ message = "mods_manifest.csv v1.5 : enrichissement automatique nexus_updated + community par dater_mods.ps1 - " + $tailleCsv + " o, md5 " + $md5Csv; content = $b64Local; sha = $metaCsv.sha; branch = "main" } | ConvertTo-Json
                $putCsv = Invoke-RestMethod -Uri ($ghApi + $ghCheminCsv) -Headers $ghHeaders -Method Put -Body $corpsCsv -ContentType "application/json" -TimeoutSec 30
                Write-Host ("Manifeste GitHub mis a jour : commit " + $putCsv.commit.sha.Substring(0, 7)) -ForegroundColor Green

                $metaV = Invoke-RestMethod -Uri ($ghApi + "VERSIONS.md?ref=main") -Headers $ghHeaders -TimeoutSec 30
                $texteV = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($metaV.content))
                $eolV = [string][char]13 + [string][char]10
                if (-not $texteV.Contains($eolV)) { $eolV = [string][char]10 }
                $lignesV = @($texteV -split [regex]::Escape($eolV))
                $nouvelleLigneV = "| mods_manifest.csv | v1.5 | " + $tailleCsv + " o | " + $md5Csv + " | MISE A JOUR : enrichi automatiquement par dater_mods.ps1 des colonnes nexus_updated (date de mise a jour Nexus) et community (verdict indicatif RETIRE/ATTENTION/OK/SILENCIEUX) ; colonnes vides = mod pas encore date ou investigue, completees au re-run |"
                $remplaceV = 0
                $outV = for ($j = 0; $j -lt $lignesV.Count; $j++) {
                    if ($remplaceV -eq 0 -and $lignesV[$j] -match '^\|\s*mods_manifest\.csv\s*\|') {
                        $remplaceV++
                        $nouvelleLigneV
                    } else {
                        $lignesV[$j]
                    }
                }
                if ($remplaceV -eq 1) {
                    $nouveauV = (@($outV) -join $eolV)
                    if ($texteV.EndsWith($eolV)) { $nouveauV += $eolV }
                    $b64V = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($nouveauV))
                    $corpsV = @{ message = "VERSIONS.md : ligne mods_manifest.csv passee en v1.5 (" + $tailleCsv + " o, md5 " + $md5Csv + ")"; content = $b64V; sha = $metaV.sha; branch = "main" } | ConvertTo-Json
                    $putV = Invoke-RestMethod -Uri ($ghApi + "VERSIONS.md") -Headers $ghHeaders -Method Put -Body $corpsV -ContentType "application/json" -TimeoutSec 30
                    Write-Host ("Registre VERSIONS.md mis a jour : commit " + $putV.commit.sha.Substring(0, 7)) -ForegroundColor Green
                } else {
                    Write-Host "Ligne mods_manifest.csv introuvable dans VERSIONS.md : registre non mis a jour." -ForegroundColor Yellow
                }
            }
        } catch {
            Write-Host ("ERREUR pendant le push GitHub : " + $_.Exception.Message) -ForegroundColor Red
            Write-Host "Le CSV local reste enrichi et sauvegarde : rien n'est perdu, relance le script."
        }
    }
}
if ($limiteAtteinte) {
    Write-Host "Relance plus tard pour completer (checkpoints conserves)." -ForegroundColor Yellow
} else {
    Write-Host "Collecte complete." -ForegroundColor Green
}
