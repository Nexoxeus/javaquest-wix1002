@echo off
title JavaQuest - Zero to Viva 3 Academy
cd /d "%~dp0"
echo Starting JavaQuest server on http://localhost:3456 ...
start "" "http://localhost:3456"
node server.js
pause
