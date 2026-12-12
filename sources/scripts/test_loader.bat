@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "test_loader.ps1"
pause
