@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "lancer_jeu.ps1"
pause
