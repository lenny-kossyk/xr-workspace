@echo off
cd /d "%~dp0"
echo Quest per USB verbinden (Developer Mode an)...
adb reverse tcp:8000 tcp:8000
echo.
echo Jetzt im Quest-Browser oeffnen:  http://localhost:8000
echo (Fenster offen lassen, Strg+C beendet den Server)
python -m http.server 8000
