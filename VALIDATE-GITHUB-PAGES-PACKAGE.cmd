@echo off
setlocal
cd /d "%~dp0"
echo Validating LifeOS GitHub Pages package...
for %%F in (index.html manifest.webmanifest sw.js .gitignore .nojekyll .github\workflows\deploy-pages.yml) do if not exist "%%F" (echo ERROR: Missing %%F& exit /b 1)
findstr /c:"LifeOS v2.14.49" index.html >nul || (echo ERROR: Wrong LifeOS version.& exit /b 1)
findstr /c:"shadowConnectDesktopFolderAndLoad" index.html >nul || (echo ERROR: Direct Shadowing folder connector missing.& exit /b 1)
findstr /c:"lifeos_shadowing_desktop_root_v1" index.html >nul || (echo ERROR: Dedicated Shadowing folder handle missing.& exit /b 1)
findstr /c:"Shadowing/" .gitignore >nul || (echo ERROR: Shadowing exclusion missing.& exit /b 1)
findstr /c:"LifeOS-Master-Sync.json" .gitignore >nul || (echo ERROR: Master file exclusion missing.& exit /b 1)
for /r %%F in (*.mp3 *.srt *.webm *.m4a *.wav) do (echo ERROR: Personal media found: %%F& exit /b 1)
echo Validation completed successfully.
endlocal
