@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "test_regionlevels.ps1"
pause
