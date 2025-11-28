@echo off
cd %~dp0

echo ============================================================================
echo Oracle Instant Client Setup
echo ============================================================================
echo.
echo This script will create a local-start.cmd file that includes the Oracle
echo Instant Client in your PATH before starting the Node.js server.
echo.
echo Please enter the absolute path to the Oracle Instant Client directory.
echo Example: C:\oracle\instantclient_21_8
echo.
set /p oraclePath=

:: Validate that the path exists
if not exist "%oraclePath%" (
    echo.
    echo ERROR: The path "%oraclePath%" does not exist.
    echo Please verify the path and try again.
    pause
    exit /b 1
)

:: Construct the local start script in project root (two levels up from scripts/win/)
(
echo @echo off
echo.
echo :: Change to the directory where the script is located (project root)
echo cd %%~dp0
echo.
echo :: Configure the Oracle Instant Client PATH
echo set PATH=%%PATH%%;"%oraclePath%"
echo.
echo :: Start Node.js application
echo node server\server.js
echo.
echo :: If the script exits, pause to see any error messages
echo if errorlevel 1 (
echo     pause
echo )
echo.
echo exit /b 0
) > ..\..\local-start.cmd

echo.
echo ============================================================================
echo Setup complete!
echo ============================================================================
echo.
echo Created local-start.cmd in your project root directory.
echo.
echo To start your application:
echo   1. Make sure you have an active SSH tunnel (run db-tunnel.cmd first)
echo   2. Run: local-start.cmd
echo.
echo The Oracle Instant Client path has been configured: %oraclePath%
echo.
pause
