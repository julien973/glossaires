# ============================================================
#  launch_game.ps1 - v2.1 - 12/12/2026 (portable paths: everything
#  is derived from the script location, works on any machine)
#  WATCHDOG LAUNCHER for The Blood of Dawnwalker.
#  This is THE way to launch the game: never manually.
#
#  v2.0 = English edition for the Nexus package. v1.0 to v1.2 were
#  the French lancer_jeu.ps1 (same logic, translated strings).
#  Carried over from v1.2: benign lines no longer shown as red
#  errors, mod counter fixed for the v4 log wording, crash
#  reporters NEVER killed, 30 s wait after a crash, UE4SS
#  crash_*.dmp detected and named in the session report.
#  v2.1: the post-crash diagnostic now ASKS FIRST. It explains in
#  detail what it will do and how long it takes, then waits for
#  your choice (Y/N, 60 s, default N). If you decline, no mod is
#  touched: only the session report is written.
#
#  What this script does, in order:
#   1. PRE-FLIGHT: game closed, restore any interrupted
#      diagnostic, loader and ini status (alert only), archive
#      the log of the previous session.
#   2. STARTS the game, then SURGICAL LIVE MONITORING: every log
#      line is attributed to its mod, per-mod line and error
#      counts, live error display, summary every 60 s. No time
#      limit: the session ends when YOU quit the game.
#   3. IF CRASH: wait 30 s without ever killing the reporters
#      (the game's UECC and UE4SS's crash_*.dmp must be able to
#      write), capture the evidence, then ASK YOU FIRST: what
#      the diagnostic does, how long it takes, Y/N (60 s, default
#      N). If you accept, it RELAUNCHES ONCE in DIAGNOSTIC MODE:
#      all mods disabled, one isolated probe instead.
#      Verdict: BASE_OK (the game holds with no mod at all) or
#      CRASH_EVEN_WITHOUT_MODS (a UE4SS/game problem, not a mod).
#      Mods are then restored automatically.
#   4. SESSION REPORT in ue4ss\rapports_sessions: per-mod table
#      (lines, errors), detailed errors, last 30 lines before a
#      crash, diagnostic verdict.
#
#  Keep the black window OPEN while playing: it is the one
#  watching and writing the report. Only close the game normally
#  (menu > quit): the report will say SESSION_OK.
# ============================================================

$ErrorActionPreference = "Continue"

$ue4ss   = $PSScriptRoot
$binDir  = Split-Path $PSScriptRoot -Parent
$mods    = Join-Path $ue4ss "Mods"
$crashes = Join-Path $env:LOCALAPPDATA "Dawnwalker\Saved\Crashes"
$logPath = Join-Path $ue4ss "UE4SS.log"
$rapports = Join-Path $ue4ss "rapports_sessions"
$archives = Join-Path $rapports "archives"
$crashDir = Join-Path $rapports "crashes"
$diagFlag = Join-Path $rapports "diag_en_cours.txt"
$fenetreDiag = 300

New-Item -ItemType Directory -Path $archives -Force | Out-Null
New-Item -ItemType Directory -Path $crashDir -Force | Out-Null

# Patterns of BENIGN lines that still contain an error word:
# they do not count as errors (since v1.2).
$faussesErreurs = @(
    '::\w+ = 0x[0-9A-Fa-f]+\s*$',
    "Could not find '.+', falling back to",
    'Failed to expose size of',
    'status=error reason=process_event: pattern not found\); using timed',
    'polling armed'
)

function Restore-Mods {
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

function Disable-Mods {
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

# ---------- PHASE 0: pre-flight ----------
if (Get-Process -Name "Dawnwalker*" -ErrorAction SilentlyContinue) {
    Write-Host "ERROR: the game is already running. Close it, then run Launch-Game.bat again"
    Write-Host "(this script must be the one launching the game, never you)."
    exit 1
}
if (Test-Path $diagFlag) {
    Write-Host "ALERT: a previous diagnostic did not finish cleanly."
    $n = Restore-Mods
    Remove-Item $diagFlag -Force -ErrorAction SilentlyContinue
    Write-Host "RESTORED: $n mod(s) re-enabled."
}
$offRestants = (Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName "enabled.txt.off") }).Count
if ($offRestants -gt 0) {
    $n = Restore-Mods
    Write-Host "ALERT: $offRestants stray enabled.txt.off file(s) found, $n restored."
}
$loaderLua = Join-Path $mods "BPModLoaderMod\Scripts\main.lua"
if (Test-Path $loaderLua) {
    $t = $null
    try { $t = Get-Content $loaderLua -Raw -ErrorAction Stop } catch {}
    if ($null -ne $t -and $t.Contains("dispatch fix 2026-12-12")) {
        Write-Host "PRE-FLIGHT: loader v2 present (marker OK)."
    } else {
        Write-Host "ALERT: the loader's main.lua does not contain the"
        Write-Host "dispatch fix 2026-12-12 marker. Check that it is the v2."
    }
} else {
    Write-Host "ALERT: loader BPModLoaderMod not found in Mods."
}
foreach ($f in @("VTableLayout.ini", "MemberVariableLayout.ini")) {
    if (Test-Path (Join-Path $ue4ss $f)) {
        Write-Host "PRE-FLIGHT: $f present."
    } else {
        Write-Host "ALERT: $f missing (official layout for this build)."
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
    Write-Host "ERROR: no exe found in $binDir"
    exit 1
}
$modsActifs = (Get-ChildItem $mods -Directory -ErrorAction SilentlyContinue | Where-Object { Test-Path (Join-Path $_.FullName "enabled.txt") }).Count
Write-Host "PRE-FLIGHT: $modsActifs mod(s) enabled, exe: $($exe.FullName)"
if (Test-Path $logPath) {
    $arch = Join-Path $archives "UE4SS_log_$(Get-Date -Format 'yyyyMMdd_HHmmss').log"
    Move-Item $logPath $arch -Force
    Write-Host "PRE-FLIGHT: previous log archived: $arch"
}

# ---------- PHASE 1: launch + monitoring ----------
Write-Host ""
Write-Host "=================================================="
Write-Host "LAUNCHING THE GAME. Keep this black window OPEN:"
Write-Host "it watches the session, mod by mod."
Write-Host "Play normally. Quit the game from the menu when"
Write-Host "you want to stop: the report writes itself."
Write-Host "=================================================="
Write-Host ""

$proc = Start-Process -FilePath $exe.FullName -PassThru
if (-not $proc) {
    Write-Host "ERROR: could not start the game."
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
            if ($ligne -match "Mod '([^']+)' has enabled\.txt, starting mod\.") {
                $modsDemarres++
            }
            $modNom = $null
            if ($ligne -match "\[Lua\] \[(?!ERROR\]|INFO\])([^\]]+)\]") { $modNom = $Matches[1] }
            $estErreur = $false
            if ($ligne -match "not valid|error|failed|erreur|exception|could not") {
                $estErreur = $true
                foreach ($faux in $faussesErreurs) {
                    if ($ligne -match $faux) { $estErreur = $false; break }
                }
            }
            if ($modNom) {
                if (-not $stats.ContainsKey($modNom)) { $stats[$modNom] = @{ Lignes = 0; Erreurs = 0 } }
                $stats[$modNom].Lignes = $stats[$modNom].Lignes + 1
                if ($estErreur) { $stats[$modNom].Erreurs = $stats[$modNom].Erreurs + 1 }
            }
            if ($estErreur -and $lignesErreur.Count -lt 100) {
                $lignesErreur += $ligne
                Write-Host "LIVE ERROR: $ligne" -ForegroundColor Red
            }
        }
    }
    if (((Get-Date) - $dernierResume).TotalSeconds -ge 60) {
        $dernierResume = Get-Date
        $modsVus = $stats.Keys.Count
        $totalErr = 0
        foreach ($k in $stats.Keys) { $totalErr += $stats[$k].Erreurs }
        Write-Host "MONITOR: $totalLignes lines, $modsVus mods active, $totalErr error(s)."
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
        if ($ligne -match "\[Lua\] \[(?!ERROR\]|INFO\])([^\]]+)\]") { $modNom = $Matches[1] }
        if ($modNom) {
            if (-not $stats.ContainsKey($modNom)) { $stats[$modNom] = @{ Lignes = 0; Erreurs = 0 } }
            $stats[$modNom].Lignes = $stats[$modNom].Lignes + 1
        }
    }
}

# ---------- crash determination ----------
if ($codeSortie -ne 0) {
    Write-Host "CRASH: the game died (code $codeSortie). Waiting 30 s for the"
    Write-Host "crash reporters to write their evidence. Reporters are"
    Write-Host "NEVER killed: do not close any window."
    Start-Sleep -Seconds 30
}
$uecc = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.LastWriteTime -gt $debutSession } |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
$dumpUE4SS = Get-ChildItem $ue4ss -Filter "crash_*.dmp" -File -ErrorAction SilentlyContinue |
    Where-Object { $_.LastWriteTime -gt $debutSession } |
    Sort-Object LastWriteTime -Descending | Select-Object -First 1
$crash = $false
$ueccNom = ""
$dumpNom = ""
if ($codeSortie -ne 0 -or $null -ne $uecc) { $crash = $true }
if ($null -ne $uecc) {
    $ueccNom = $uecc.Name
    Copy-Item $uecc.FullName $crashDir -Recurse -Force
    Write-Host "CRASH DETECTED: report $ueccNom copied to rapports_sessions\crashes." -ForegroundColor Red
}
if ($null -ne $dumpUE4SS) {
    $dumpNom = $dumpUE4SS.Name
    Write-Host "CRASH DETECTED: UE4SS dump $dumpNom (in the ue4ss folder, KEEP IT)." -ForegroundColor Red
}

# ---------- PHASE 2: diagnostic if crash (CONSENT FIRST) ----------
$diagVerdict = ""
$diagDetail = ""
$diagAccepte = $false
if ($crash) {
    Write-Host ""
    Write-Host "=================================================="
    Write-Host "A CRASH WAS DETECTED. An automatic diagnostic is"
    Write-Host "available. Here is EXACTLY what it would do:"
    Write-Host "  1. Temporarily disable ALL your mods (each"
    Write-Host "     enabled.txt renamed to enabled.txt.off)."
    Write-Host "  2. Install one tiny isolated probe mod (the"
    Write-Host "     ONLY mod active during the test)."
    Write-Host "  3. Relaunch the game by itself and watch it for"
    Write-Host "     $fenetreDiag s (5 minutes). You touch nothing."
    Write-Host "  4. Close the game, remove the probe, re-enable"
    Write-Host "     ALL your mods automatically. Nothing is lost."
    Write-Host "TOTAL TIME: about 7 minutes. You have nothing to do."
    Write-Host "Verdict it gives: BASE_OK (the game holds with no"
    Write-Host "mod: the crash comes from a mod) or"
    Write-Host "CRASH_EVEN_WITHOUT_MODS (a game/UE4SS problem)."
    Write-Host "=================================================="
    Write-Host "Run the diagnostic now?"
    Write-Host "[Y] yes, run it    [N] no, just write the report"
    $choixDiag = ""
    for ($i = 60; $i -gt 0; $i--) {
        $touchePret = $false
        try { $touchePret = [Console]::KeyAvailable } catch {}
        if ($touchePret) {
            $choixDiag = [Console]::ReadKey($true).Key.ToString()
            break
        }
        if ($i % 10 -eq 0) { Write-Host "Waiting for your answer: $i s left (default: N)" }
        Start-Sleep -Seconds 1
    }
    if ($choixDiag -eq "Y") { $diagAccepte = $true }
}
if ($crash -and $diagAccepte) {
    Write-Host ""
    Write-Host "=================================================="
    Write-Host "DIAGNOSTIC MODE: all mods are about to be disabled"
    Write-Host "and the game relaunched with one isolated probe, to"
    Write-Host "tell if the game holds WITHOUT ANY mod (5 minutes)."
    Write-Host "=================================================="
    if (Test-Path $logPath) {
        Move-Item $logPath (Join-Path $crashDir "UE4SS_log_crash_$(Get-Date -Format 'yyyyMMdd_HHmmss').log") -Force
    }
    Set-Content -Path $diagFlag -Value "diag" -Encoding ASCII
    $desactives = Disable-Mods
    Write-Host "DIAG: $desactives mod(s) disabled (enabled.txt -> .off)."
    $sondeDir = Join-Path $mods "ZZ_ProbeDiag"
    if (Test-Path $sondeDir) { Remove-Item $sondeDir -Recurse -Force }
    New-Item -ItemType Directory -Path (Join-Path $sondeDir "Scripts") -Force | Out-Null
    $sondeLua = @'
-- ZZ_ProbeDiag: isolated probe for the diagnostic mode of launch_game.ps1
local function P(msg) print("[PROBE] " .. msg) end
P("probe started")
local okPre = pcall(RegisterLoadMapPreHook, function() P("LoadMap PRE hook fired") end)
P("RegisterLoadMapPreHook return = " .. tostring(okPre))
local okPost = pcall(RegisterLoadMapPostHook, function() P("LoadMap POST hook fired") end)
P("RegisterLoadMapPostHook return = " .. tostring(okPost))
local bpFait = false
local okBP = pcall(RegisterBeginPlayPostHook, function()
    if not bpFait then bpFait = true; P("BeginPlay post hook fired") end
end)
P("RegisterBeginPlayPostHook return = " .. tostring(okBP))
ExecuteInGameThread(function()
    P("ExecuteInGameThread fired")
    local okF, obj = pcall(StaticFindObject, "/Script/Engine.Default__KismetSystemLibrary")
    P("StaticFindObject ok=" .. tostring(okF) .. " obj=" .. tostring(obj ~= nil))
    P("ExecuteInGameThread finished without crash")
end)
P("ExecuteInGameThread scheduled, probe loaded")
'@
    Set-Content -Path (Join-Path $sondeDir "Scripts\main.lua") -Value $sondeLua -Encoding ASCII
    Set-Content -Path (Join-Path $sondeDir "enabled.txt") -Value "" -Encoding ASCII
    Start-Sleep -Seconds 1
    $procDiag = Start-Process -FilePath $exe.FullName -PassThru
    $tDiag = Get-Date
    $diagVerdict = "UNKNOWN"
    $sondeVue = $false
    while ($true) {
        if ($procDiag.HasExited) { break }
        if (((Get-Date) - $tDiag).TotalSeconds -ge $fenetreDiag) { $diagVerdict = "BASE_OK"; break }
        $rawDiag = $null
        try { $rawDiag = Get-Content $logPath -Raw -ErrorAction Stop } catch {}
        if ($null -ne $rawDiag) {
            $itemDiag = Get-Item $logPath -ErrorAction SilentlyContinue
            if ($itemDiag -and $itemDiag.LastWriteTime -gt $tDiag) {
                if (-not $sondeVue -and $rawDiag.Contains("probe started")) {
                    $sondeVue = $true
                    Write-Host "DIAG: probe loaded, UE4SS works."
                }
            }
        }
        Start-Sleep -Seconds 3
    }
    if ($diagVerdict -ne "BASE_OK") {
        Start-Sleep -Seconds 20
        $ueccDiag = Get-ChildItem $crashes -Directory -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt $tDiag } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($null -ne $ueccDiag) {
            $diagVerdict = "CRASH_EVEN_WITHOUT_MODS"
            Copy-Item $ueccDiag.FullName $crashDir -Recurse -Force
            $diagDetail = "diagnostic UECC: $($ueccDiag.Name)"
        } else {
            $diagVerdict = "UNKNOWN"
            $diagDetail = "the game died with no report during the diagnostic"
        }
        $dumpDiag = Get-ChildItem $ue4ss -Filter "crash_*.dmp" -File -ErrorAction SilentlyContinue |
            Where-Object { $_.LastWriteTime -gt $tDiag } |
            Sort-Object LastWriteTime -Descending | Select-Object -First 1
        if ($null -ne $dumpDiag) {
            $diagDetail += " ; UE4SS dump: $($dumpDiag.Name)"
        }
    } else {
        Stop-Process -Name "Dawnwalker*" -Force -ErrorAction SilentlyContinue
        $diagDetail = "boot + menu held $fenetreDiag s with no mod at all"
    }
    Copy-Item (Join-Path $sondeDir "Scripts\main.lua") $crashDir -Force
    Remove-Item $sondeDir -Recurse -Force
    $restaures = Restore-Mods
    Remove-Item $diagFlag -Force -ErrorAction SilentlyContinue
    Write-Host "DIAG: verdict $diagVerdict ($diagDetail)."
    Write-Host "DIAG: $restaures mod(s) re-enabled, probe removed."
} elseif ($crash) {
    $diagVerdict = "SKIPPED_BY_USER"
    $diagDetail = "you chose not to run the automatic diagnostic"
    Write-Host "DIAGNOSTIC: skipped by you. No mod was touched."
    Write-Host "The session report is still written, with all the"
    Write-Host "evidence captured before your choice."
}

# ---------- PHASE 3: session report ----------
$verdictSession = "SESSION_OK"
if ($crash) { $verdictSession = "CRASH" }
$rapport = @()
$rapport += "=== SESSION REPORT OF $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') ==="
$rapport += "Duration: $([int]$duree.TotalMinutes) min, log lines: $totalLignes, mods started: $modsDemarres"
$rapport += "Session verdict: $verdictSession (exit code: $codeSortie)"
if ($crash) {
    $rapport += "Crash report: $ueccNom (copied to rapports_sessions\crashes)"
    if ($dumpNom -ne "") { $rapport += "UE4SS dump: $dumpNom (in the ue4ss folder, KEEP IT)" }
}
$rapport += ""
$rapport += "--- Per-mod activity (lines / errors) ---"
foreach ($k in ($stats.Keys | Sort-Object)) {
    $rapport += ("{0} : {1} line(s), {2} error(s)" -f $k, $stats[$k].Lignes, $stats[$k].Erreurs)
}
$rapport += ""
if ($lignesErreur.Count -gt 0) {
    $rapport += "--- Session errors (max 100) ---"
    $rapport += $lignesErreur
    $rapport += ""
}
if ($crash) {
    $rapport += "--- Last 30 lines before death ---"
    $fin = @()
    while ($dernieresLignes.Count -gt 30) { $null = $dernieresLignes.Dequeue() }
    while ($dernieresLignes.Count -gt 0) { $fin += $dernieresLignes.Dequeue() }
    $rapport += $fin
    $rapport += ""
    $rapport += "--- Diagnostic (relaunch with no mod, isolated probe) ---"
    if ($diagVerdict -eq "SKIPPED_BY_USER") { $rapport += "Verdict: $diagVerdict (no relaunch happened)" }
    else { $rapport += "Verdict: $diagVerdict ($diagDetail)" }
}
$cheminRapport = Join-Path $rapports "session_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
Set-Content -Path $cheminRapport -Value $rapport -Encoding UTF8

Write-Host ""
Write-Host "=================================================="
Write-Host "SESSION ENDED: $verdictSession"
if ($crash) {
    Write-Host "Diagnostic: $diagVerdict"
    if ($diagVerdict -eq "SKIPPED_BY_USER") {
        Write-Host "No diagnostic was run (your choice). To get a"
        Write-Host "verdict later: play again, and accept it if a"
        Write-Host "crash happens."
    } else {
        Write-Host "BASE_OK = the crash comes from a mod (see the report),"
        Write-Host "CRASH_EVEN_WITHOUT_MODS = a game/UE4SS problem, not a mod."
    }
    if ($dumpNom -ne "") { Write-Host "Keep the UE4SS dump: $dumpNom" }
} else {
    Write-Host "No crash. Enjoy the game."
}
Write-Host "Report: $cheminRapport"
Write-Host "If anything goes wrong: paste the report to the mod author."
Write-Host "=================================================="

