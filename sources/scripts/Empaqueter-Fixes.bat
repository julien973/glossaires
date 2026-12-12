@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "empaqueter_fixes.ps1"
pause
