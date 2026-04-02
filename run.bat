@echo off
echo ==============================================
echo Starting Boon Tree Food (BTF-test) Server
echo Single Server Deployment Mode (Django + React Front)
echo ==============================================
echo.

echo Please keep this window open. 
echo Your website is ready at: http://localhost:8000
echo.

echo Starting Server...
cmd /k "cd /d d:\PoomAIWeb\BTF-test\backend && ..\backend_env\Scripts\python.exe manage.py runserver"
