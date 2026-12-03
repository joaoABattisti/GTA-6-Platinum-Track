@echo off
chcp 65001 >nul
title GTA VI Tracker - servidor local
echo Abrindo GTA VI Tracker em http://localhost:8000
echo Mantenha esta janela aberta enquanto usa o app.
echo Para encerrar, pressione Ctrl+C.
start "" http://localhost:8000
python -m http.server 8000
pause