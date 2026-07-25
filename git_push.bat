@echo off
cd /d "C:\Users\Usuario\Documents\sem nome por enquanto"

echo ========================================
echo Iniciando setup do Git...
echo ========================================

git init
git remote add origin https://github.com/C-Gabriel-ferreira/sem-nome-ainda.git
git add .
git commit -m "🎮 Retro Fighting Engine - Motor de jogo de luta 2D estilo arcade"
git branch -M main
git push -u origin main

echo ========================================
echo Pronto! Verifique o GitHub.
echo ========================================
pause
