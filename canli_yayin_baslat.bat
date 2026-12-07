@echo off
rem Canli yayin abone ekrani - OBS Tarayici Kaynagi: http://127.0.0.1:8765/
cd /d "%~dp0canli_yayin"
set "PY=%LOCALAPPDATA%\Python\bin\python.exe"
if not exist "%PY%" set "PY=%LOCALAPPDATA%\Python\pythoncore-3.12-64\python.exe"
if not exist "%PY%" set "PY=python"
title Canli Yayin Abone Ekrani
"%PY%" sunucu.py --profil biradim %*
pause
