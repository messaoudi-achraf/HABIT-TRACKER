@echo off
cd /d "C:\Users\achme\Desktop\habit-tracker-app"
docker-compose up -d
pause
timeout /t 5
start http://localhost:3000