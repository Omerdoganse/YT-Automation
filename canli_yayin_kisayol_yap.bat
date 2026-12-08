@echo off
rem Masaustune "BirAdim Canli Yayin" kisayolunu ekler (yayini acmaz)
cd /d "%~dp0canli_yayin"
set "PY=%LOCALAPPDATA%\Python\bin\python.exe"
if not exist "%PY%" set "PY=%LOCALAPPDATA%\Python\pythoncore-3.12-64\python.exe"
if not exist "%PY%" set "PY=python"
"%PY%" yayin_ac.py --kisayol
