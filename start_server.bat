@echo off
title DIP Master Hub Server
echo Starting DIP Master Hub on http://localhost:8765 ...
start "" "http://localhost:8765"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8765
