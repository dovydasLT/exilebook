@echo off
rem Paleidzia Exilebook. Zaidimas turi veikti "Windowed Fullscreen" rezimu, kad overlay matytusi.
cd /d "%~dp0"
start "" "node_modules\electron\dist\electron.exe" .
