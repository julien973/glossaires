@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "launch_game.ps1"
pause
