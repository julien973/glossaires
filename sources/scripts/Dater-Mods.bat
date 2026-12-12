@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "dater_mods.ps1"
pause
