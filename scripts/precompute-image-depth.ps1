$ErrorActionPreference = 'Stop'
Push-Location (Split-Path -Parent $PSScriptRoot)
try {
  # Development only: visitors receive the PNG maps, never the inference model.
  npx --yes --package=img-auto-parallax-build@0.2.1 img-auto-parallax-build precompute assets/art/canopy-banasan-real-v6.png assets/art/living-archive-banasan-real-v5.png
  if ($LASTEXITCODE -ne 0) { throw 'Depth map generation failed.' }
} finally {
  Pop-Location
}
