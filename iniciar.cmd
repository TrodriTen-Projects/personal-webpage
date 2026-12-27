@echo off
rem Arranca la web de trodri.ten en este equipo. Antes instala las dependencias que falten.
cd /d "%~dp0"
rem Instala lo que falte (es rapido si ya esta todo al dia).
echo Revisando dependencias...
call npm install --no-audit --no-fund
call npm run dev -- --open
pause
