@echo off
setlocal EnableExtensions
cd /d "%~dp0"
set "NODE_EXE=C:\Users\ali.hasnain\tools\node\node.exe"
if not exist "%NODE_EXE%" set "NODE_EXE=node"
echo ============================================================
echo LifeOS v2.14.82 GitHub Pages Package Validation
echo ============================================================
for %%F in (
 "index.html" "manifest.webmanifest" "sw.js" "offline.html" ".nojekyll" ".gitignore" "README.md"
 "icons\favicon-32.png" "icons\apple-touch-icon.png" "icons\icon-192.png" "icons\icon-512.png"
 "validate-inline-scripts-v2.14.82.cjs" "validate-lifeos-v2.14.82.cjs" "verify-checksums-v2.14.82.cjs" "SHA256SUMS.txt"
) do if not exist "%%~F" (echo ERROR: Required file missing: %%~F& exit /b 1)
"%NODE_EXE%" "verify-checksums-v2.14.82.cjs" "%CD%" || exit /b 1
"%NODE_EXE%" "validate-inline-scripts-v2.14.82.cjs" "index.html" || exit /b 1
"%NODE_EXE%" "validate-lifeos-v2.14.82.cjs" "index.html" || exit /b 1
findstr /c:"lifeos-v2.14.82" "sw.js" >nul || (echo ERROR: Wrong service-worker cache version.& exit /b 1)
echo Validation completed successfully.
endlocal
