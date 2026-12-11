@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "sonde_vlayout.ps1"
pause
