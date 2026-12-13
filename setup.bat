@echo off
REM ============================================
REM Folder Structure Setup for
REM Student Assignment & Performance Tracker
REM ============================================

echo Creating folders...

mkdir "app\login" 2>nul
mkdir "app\register" 2>nul
mkdir "app\admin\dashboard" 2>nul
mkdir "app\admin\students" 2>nul
mkdir "app\admin\teachers" 2>nul
mkdir "app\admin\users\[id]\edit" 2>nul
mkdir "app\admin\classes" 2>nul
mkdir "app\teacher\dashboard" 2>nul
mkdir "app\teacher\assignments\new" 2>nul
mkdir "app\teacher\assignments\[id]\edit" 2>nul
mkdir "app\teacher\assignments\[id]\submissions" 2>nul
mkdir "app\teacher\submissions\[id]\evaluate" 2>nul
mkdir "app\student\dashboard" 2>nul
mkdir "app\student\assignments\[id]\submit" 2>nul
mkdir "app\student\submissions" 2>nul
mkdir "app\api\auth\register" 2>nul
mkdir "app\api\auth\login" 2>nul
mkdir "app\api\auth\logout" 2>nul
mkdir "app\api\auth\me" 2>nul
mkdir "app\api\users\[id]" 2>nul
mkdir "app\api\assignments\[id]" 2>nul
mkdir "app\api\submissions\[id]" 2>nul
mkdir "app\api\classes\[id]" 2>nul
mkdir "components\layout" 2>nul
mkdir "components\ui" 2>nul
mkdir "components\forms" 2>nul
mkdir "components\stats" 2>nul
mkdir "models" 2>nul
mkdir "lib" 2>nul
mkdir "types" 2>nul

echo Creating files...

if not exist "app\admin\layout.tsx" type nul > "app\admin\layout.tsx"
if not exist "app\admin\dashboard\page.tsx" type nul > "app\admin\dashboard\page.tsx"
if not exist "app\admin\students\page.tsx" type nul > "app\admin\students\page.tsx"
if not exist "app\admin\teachers\page.tsx" type nul > "app\admin\teachers\page.tsx"
if not exist "app\admin\users\[id]\edit\page.tsx" type nul > "app\admin\users\[id]\edit\page.tsx"
if not exist "app\admin\classes\page.tsx" type nul > "app\admin\classes\page.tsx"
if not exist "app\teacher\layout.tsx" type nul > "app\teacher\layout.tsx"
if not exist "app\teacher\dashboard\page.tsx" type nul > "app\teacher\dashboard\page.tsx"
if not exist "app\teacher\assignments\page.tsx" type nul > "app\teacher\assignments\page.tsx"
if not exist "app\teacher\assignments\new\page.tsx" type nul > "app\teacher\assignments\new\page.tsx"
if not exist "app\teacher\assignments\[id]\page.tsx" type nul > "app\teacher\assignments\[id]\page.tsx"
if not exist "app\teacher\assignments\[id]\edit\page.tsx" type nul > "app\teacher\assignments\[id]\edit\page.tsx"
if not exist "app\teacher\assignments\[id]\submissions\page.tsx" type nul > "app\teacher\assignments\[id]\submissions\page.tsx"
if not exist "app\teacher\submissions\[id]\evaluate\page.tsx" type nul > "app\teacher\submissions\[id]\evaluate\page.tsx"
if not exist "app\student\layout.tsx" type nul > "app\student\layout.tsx"
if not exist "app\student\dashboard\page.tsx" type nul > "app\student\dashboard\page.tsx"
if not exist "app\student\assignments\page.tsx" type nul > "app\student\assignments\page.tsx"
if not exist "app\student\assignments\[id]\page.tsx" type nul > "app\student\assignments\[id]\page.tsx"
if not exist "app\student\assignments\[id]\submit\page.tsx" type nul > "app\student\assignments\[id]\submit\page.tsx"
if not exist "app\student\submissions\page.tsx" type nul > "app\student\submissions\page.tsx"
if not exist "app\login\page.tsx" type nul > "app\login\page.tsx"
if not exist "app\register\page.tsx" type nul > "app\register\page.tsx"
if not exist "app\api\auth\register\route.ts" type nul > "app\api\auth\register\route.ts"
if not exist "app\api\auth\login\route.ts" type nul > "app\api\auth\login\route.ts"
if not exist "app\api\auth\logout\route.ts" type nul > "app\api\auth\logout\route.ts"
if not exist "app\api\auth\me\route.ts" type nul > "app\api\auth\me\route.ts"
if not exist "app\api\users\route.ts" type nul > "app\api\users\route.ts"
if not exist "app\api\users\[id]\route.ts" type nul > "app\api\users\[id]\route.ts"
if not exist "app\api\assignments\route.ts" type nul > "app\api\assignments\route.ts"
if not exist "app\api\assignments\[id]\route.ts" type nul > "app\api\assignments\[id]\route.ts"
if not exist "app\api\submissions\route.ts" type nul > "app\api\submissions\route.ts"
if not exist "app\api\submissions\[id]\route.ts" type nul > "app\api\submissions\[id]\route.ts"
if not exist "app\api\classes\route.ts" type nul > "app\api\classes\route.ts"
if not exist "app\api\classes\[id]\route.ts" type nul > "app\api\classes\[id]\route.ts"
if not exist "components\layout\Sidebar.tsx" type nul > "components\layout\Sidebar.tsx"
if not exist "components\layout\Topbar.tsx" type nul > "components\layout\Topbar.tsx"
if not exist "components\layout\DashboardShell.tsx" type nul > "components\layout\DashboardShell.tsx"
if not exist "components\ui\Button.tsx" type nul > "components\ui\Button.tsx"
if not exist "components\ui\Input.tsx" type nul > "components\ui\Input.tsx"
if not exist "components\ui\Card.tsx" type nul > "components\ui\Card.tsx"
if not exist "components\ui\Table.tsx" type nul > "components\ui\Table.tsx"
if not exist "components\ui\Badge.tsx" type nul > "components\ui\Badge.tsx"
if not exist "components\ui\Modal.tsx" type nul > "components\ui\Modal.tsx"
if not exist "components\ui\Loader.tsx" type nul > "components\ui\Loader.tsx"
if not exist "components\ui\Toast.tsx" type nul > "components\ui\Toast.tsx"
if not exist "components\forms\LoginForm.tsx" type nul > "components\forms\LoginForm.tsx"
if not exist "components\forms\RegisterForm.tsx" type nul > "components\forms\RegisterForm.tsx"
if not exist "components\forms\UserForm.tsx" type nul > "components\forms\UserForm.tsx"
if not exist "components\forms\ClassForm.tsx" type nul > "components\forms\ClassForm.tsx"
if not exist "components\forms\AssignmentForm.tsx" type nul > "components\forms\AssignmentForm.tsx"
if not exist "components\forms\SubmissionForm.tsx" type nul > "components\forms\SubmissionForm.tsx"
if not exist "components\forms\EvaluationForm.tsx" type nul > "components\forms\EvaluationForm.tsx"
if not exist "components\stats\StatCard.tsx" type nul > "components\stats\StatCard.tsx"
if not exist "models\User.ts" type nul > "models\User.ts"
if not exist "models\Assignment.ts" type nul > "models\Assignment.ts"
if not exist "models\Submission.ts" type nul > "models\Submission.ts"
if not exist "models\Class.ts" type nul > "models\Class.ts"
if not exist "lib\mongodb.ts" type nul > "lib\mongodb.ts"
if not exist "lib\auth.ts" type nul > "lib\auth.ts"
if not exist "lib\validators.ts" type nul > "lib\validators.ts"
if not exist "lib\utils.ts" type nul > "lib\utils.ts"
if not exist "lib\constants.ts" type nul > "lib\constants.ts"
if not exist "types\index.ts" type nul > "types\index.ts"
if not exist "middleware.ts" type nul > "middleware.ts"

echo.
echo ============================================
echo DONE: Folder structure created successfully.
echo ============================================
echo.
pause