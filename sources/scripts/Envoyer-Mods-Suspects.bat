@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "envoyer_mods_suspects.ps1"
pause
