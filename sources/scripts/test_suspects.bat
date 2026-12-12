@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "test_suspects.ps1"
pause
