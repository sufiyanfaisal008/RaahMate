@echo off
cd /d "%~dp0"
set PORT=5344
set API_PORT=4344
set TEMP=D:\RaahMate\_runtime\tmp
set TMP=D:\RaahMate\_runtime\tmp
set NPM_CONFIG_CACHE=D:\RaahMate\_runtime\npm-cache
node scripts/start.mjs
pause
