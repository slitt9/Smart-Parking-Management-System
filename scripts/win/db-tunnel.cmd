@echo off
setlocal enabledelayedexpansion

:: Change to the directory where the script is located
cd %~dp0

:: File path - go up two levels to reach project root
set ENV_FILE_PATH=..\..\.env
set TMP_FILE_PATH=temp.env

:: Define a range for finding available ports
set START=50000
set END=55000
set chosen_port=

:: Variable to track if DB_CONNECTION_STRING is found
set found_connection_string=0

:: Delete temp file if it already exists
if exist %TMP_FILE_PATH% (
    del %TMP_FILE_PATH% >nul
)

:: Check if DB_CONNECTION_STRING variable exists in the .env file
findstr /B "DB_CONNECTION_STRING=" %ENV_FILE_PATH% >nul && SET found_connection_string=1

:: Check if DB_CONNECTION_STRING was found, if not, exit 1
if not !found_connection_string!==1 (
    echo ERROR: DB_CONNECTION_STRING not found in the .env file.
    echo Please ensure your .env file contains: DB_CONNECTION_STRING=50003
    exit /b 1
)

:: Loop through the range and check if the port is in use
for /l %%i in (%START%,1,%END%) do (
    netstat -an | find "%%i" >nul
    if errorlevel 1 (
        :: Port is available
        set chosen_port=%%i
        goto foundPort
    )
)

:foundPort
if "%chosen_port%"=="" (
    echo No free port found in range 50000-55000.
    exit /b 1
)

:: Replace DB_CONNECTION_STRING in the .env file
for /F "tokens=1,* delims=:" %%l in ('findstr /n "^" %ENV_FILE_PATH%') do (
    set "line=%%m"
    if "%%m"=="" (
        echo. >> %TMP_FILE_PATH%
    ) else if "!line:~0,21!"=="DB_CONNECTION_STRING=" (
        echo DB_CONNECTION_STRING=localhost:!chosen_port!/stu >> %TMP_FILE_PATH%
    ) else (
        echo !line! >> %TMP_FILE_PATH%
    )
)

:: Move temp file back to original .env file
move /Y %TMP_FILE_PATH% %ENV_FILE_PATH% >nul

:: Delete the temporary file
if exist %TMP_FILE_PATH% (
    del %TMP_FILE_PATH% >nul
)

echo.
echo Building SSH tunnel on port !chosen_port! to your Oracle database...
echo Updated DB_CONNECTION_STRING in .env to: localhost:!chosen_port!/stu
echo.
echo IMPORTANT: Keep this terminal window open while developing!
echo The SSH tunnel must remain active for database connections to work.
echo.
set /p cwl_name=Enter your CWL name: 

:: Try to find ssh in the system's PATH
where /q ssh
if errorlevel 0 (
    echo Establishing SSH tunnel...
    ssh -L !chosen_port!:dbhost.students.cs.ubc.ca:1522 !cwl_name!@remote.students.cs.ubc.ca
    goto :end
)

:: Check for Plink availability and run the appropriate command
if exist "%ProgramFiles%"\PuTTY\plink.exe (
    echo Establishing SSH tunnel using PuTTY Plink...
    "%ProgramFiles%"\PuTTY\plink.exe -L !chosen_port!:dbhost.students.cs.ubc.ca:1522 !cwl_name!@remote.students.cs.ubc.ca
    goto :end
) else if exist "%ProgramFiles(x86)%"\PuTTY\plink.exe (
    echo Establishing SSH tunnel using PuTTY Plink...
    "%ProgramFiles(x86)%"\PuTTY\plink.exe -L !chosen_port!:dbhost.students.cs.ubc.ca:1522 !cwl_name!@remote.students.cs.ubc.ca
    goto :end
) else (
    echo.
    echo ERROR: Neither SSH nor PuTTY's Plink was found on your system.
    echo.
    echo If you have SSH installed, please ensure it is in your PATH variable.
    echo You can install OpenSSH for Windows or PuTTY.
    echo.
    echo Otherwise, you might need to manually set up the SSH tunnel using your preferred SSH client:
    echo   ssh -L !chosen_port!:dbhost.students.cs.ubc.ca:1522 !cwl_name!@remote.students.cs.ubc.ca
    echo.
    pause
    exit /b 1
)

:end
exit /b 0
