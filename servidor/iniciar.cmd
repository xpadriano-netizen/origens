@echo off
set "LOG=%~dp0..\servidor.log"
set "NODE=node"
if exist "%USERPROFILE%\.local\bin\claude.exe" set "ORIGENS_CLAUDE=%USERPROFILE%\.local\bin\claude.exe"
for /d %%D in ("%LOCALAPPDATA%\Microsoft\WinGet\Packages\OpenJS.NodeJS.LTS_*") do for /d %%N in ("%%D\node-v*") do if exist "%%N\node.exe" set "NODE=%%N\node.exe"
echo [%date% %time%] iniciando >> "%LOG%"
"%NODE%" "%~dp0servidor.mjs" >> "%LOG%" 2>&1
set "COD=%errorlevel%"
echo [%date% %time%] encerrado, codigo %COD% >> "%LOG%"
exit /b %COD%
