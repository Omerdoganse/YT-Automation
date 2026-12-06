@echo off
rem Shorts Studyoyu BirAdim kanaliyla baslatir.
rem python/pythonw yerine tam yol: Microsoft Store kisayolu PATHte once gelirse program acilmiyordu.
cd /d "%~dp0"
set "PYW=%LOCALAPPDATA%\Python\bin\pythonw.exe"
if not exist "%PYW%" set "PYW=%LOCALAPPDATA%\Python\pythoncore-3.12-64\pythonw.exe"
if not exist "%PYW%" set "PYW=pythonw"
start "" "%PYW%" main.py --profil biradim %*
