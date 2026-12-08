@echo off
rem Tek tusla BirAdim canli yayini: abone ekrani + YouTube yayini + OBS
cd /d "%~dp0canli_yayin"
set "PY=%LOCALAPPDATA%\Python\bin\python.exe"
if not exist "%PY%" set "PY=%LOCALAPPDATA%\Python\pythoncore-3.12-64\python.exe"
if not exist "%PY%" set "PY=python"
title BirAdim Canli Yayin Aciliyor
"%PY%" yayin_ac.py %*
if errorlevel 1 pause
timeout /t 5 >nul
