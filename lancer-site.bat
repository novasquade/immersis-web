@echo off
title IMMERSIS - Serveur local
cd /d "%~dp0"
echo ======================================================
echo   IMMERSIS - Lancement du site immersif en local
echo   Adresse : http://localhost:8080
echo   Fermez cette fenetre pour arreter le serveur.
echo ======================================================
start "" "http://localhost:8080"
python -m http.server 8080
pause
