# Script: setup-review-saas.ps1
# Run this script from inside: C:\Users\vivom\Desktop\google

$base = "C:\Users\vivom\Desktop\google"

# Define folder paths
$folders = @(
    "$base\src",
    "$base\src\config",
    "$base\src\middleware",
    "$base\src\utils",
    "$base\src\models",
    "$base\src\routes",
    "$base\src\controllers"
)

# Define file paths
$files = @(
    "$base\package.json",
    "$base\.env.example",
    "$base\src\server.js",
    "$base\src\config\db.js",
    "$base\src\middleware\auth.js",
    "$base\src\middleware\isAdmin.js",
    "$base\src\middleware\errorHandler.js",
    "$base\src\utils\slugify.js",
    "$base\src\models\User.js",
    "$base\src\models\Business.js",
    "$base\src\models\Location.js",
    "$base\src\models\Feedback.js",
    "$base\src\models\ReviewEvent.js",
    "$base\src\routes\auth.routes.js",
    "$base\src\routes\business.routes.js",
    "$base\src\routes\location.routes.js",
    "$base\src\routes\public.routes.js",
    "$base\src\routes\admin.routes.js",
    "$base\src\controllers\auth.controller.js",
    "$base\src\controllers\business.controller.js",
    "$base\src\controllers\location.controller.js",
    "$base\src\controllers\public.controller.js",
    "$base\src\controllers\admin.controller.js"
)

# Create folders if they don't exist
foreach ($folder in $folders) {
    if (-not (Test-Path $folder)) {
        New-Item -ItemType Directory -Path $folder | Out-Null
        Write-Output "Created folder: $folder"
    }
}

# Create empty files if they don't exist
foreach ($file in $files) {
    if (-not (Test-Path $file)) {
        New-Item -ItemType File -Path $file | Out-Null
        Write-Output "Created file: $file"
    }
}
