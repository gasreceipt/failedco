@echo off
setlocal enabledelayedexpansion

echo Checking Git configuration...

git config user.email >nul 2>&1
if %errorlevel% neq 0 (
    echo Git user.email not set.
    set /p email="Enter your email for Git: "
    git config --global user.email "!email!"
)

git config user.name >nul 2>&1
if %errorlevel% neq 0 (
    echo Git user.name not set.
    set /p name="Enter your name for Git: "
    git config --global user.name "!name!"
)

echo.
echo Initializing Git repository...
git init

echo.
echo Adding files...
git add .

echo.
echo Committing files...
git commit -m "Initial commit: Failed Co. Store"

echo.
echo Renaming branch to main...
git branch -M main

echo.
echo Adding remote origin...
git remote add origin https://github.com/gasreceipt/failedco 2>nul
if %errorlevel% neq 0 echo Remote origin already exists (skipping add).

echo.
echo Pushing to GitHub...
git push -u origin main

echo.
echo Done.
pause
