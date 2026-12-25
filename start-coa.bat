@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-coa.ps1" %*
pause
