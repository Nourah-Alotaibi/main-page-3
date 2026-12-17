@echo off
cd /d "%~dp0"
echo Main Page 3 - http://127.0.0.1:5183/
dotnet run --urls http://127.0.0.1:5183
if errorlevel 1 pause
