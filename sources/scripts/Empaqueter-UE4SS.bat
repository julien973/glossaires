@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "empaqueter_ue4ss.ps1"
pause
