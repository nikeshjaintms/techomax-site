Add-Type -AssemblyName System.Drawing

$srcDir = "d:\techomax\public\images\client logo"
$outDir = "d:\techomax\public\images\client-logos-clean"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$mapping = [ordered]@{
  "Shree shakti logo 1.png" = "shree-shakti.png"
  "N24_New_color_logo-removebg-preview.png" = "n24.png"
  "krishna international logo 1.png" = "krishna-international.png"
  "Kamdhenu industries logo (1).png" = "kamdhenu-industries.png"
  "ChatGPT Image Sep 2, 2026, 12_44_07 PM.png" = "vertis.png"
  "logo_transparent.png" = "client-1.png"
  "logo_remove_background.png" = "client-2.png"
  "logo-_dOsZG7i.png" = "client-3.png"
  "logo (1).png" = "client-4.png"
  "logo (1) (1).png" = "client-5.png"
  "logo.jpg" = "client-6.png"
  "logo.1.jpg" = "client-7.png"
}

foreach ($entry in $mapping.GetEnumerator()) {
  $srcPath = Join-Path $srcDir $entry.Key
  $outPath = Join-Path $outDir $entry.Value
  if (-not (Test-Path $srcPath)) { Write-Host "MISSING $srcPath"; continue }

  $orig = [System.Drawing.Bitmap]::new($srcPath)
  $w = $orig.Width
  $h = $orig.Height

  $scalePre = 1.0
  if ($w -gt 1400 -or $h -gt 1400) {
    $scalePre = [Math]::Min(1400.0 / $w, 1400.0 / $h)
  }
  $pw = [Math]::Max(1, [int][Math]::Round($w * $scalePre))
  $ph = [Math]::Max(1, [int][Math]::Round($h * $scalePre))

  $bmp = [System.Drawing.Bitmap]::new($pw, $ph, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $gPre = [System.Drawing.Graphics]::FromImage($bmp)
  $gPre.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $gPre.DrawImage($orig, 0, 0, $pw, $ph)
  $gPre.Dispose()
  $orig.Dispose()

  $isCheckerboard = ($entry.Key -eq "ChatGPT Image Sep 2, 2026, 12_44_07 PM.png")
  $tl = $bmp.GetPixel(0, 0)
  $hasOpaqueCorner = ($tl.A -gt 200)

  if ($isCheckerboard) {
    for ($y = 0; $y -lt $ph; $y++) {
      for ($x = 0; $x -lt $pw; $x++) {
        $c = $bmp.GetPixel($x, $y)
        $mx = [Math]::Max($c.R, [Math]::Max($c.G, $c.B))
        $mn = [Math]::Min($c.R, [Math]::Min($c.G, $c.B))
        if ($mx -gt 210 -and ($mx - $mn) -lt 24) {
          $bmp.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, $c.R, $c.G, $c.B))
        }
      }
    }
  } elseif ($hasOpaqueCorner) {
    # Flood-fill light neutral background from all 4 borders
    $visited = New-Object 'bool[,]' $pw, $ph
    $q = [System.Collections.Generic.Queue[System.Drawing.Point]]::new()
    for ($x = 0; $x -lt $pw; $x++) {
      $q.Enqueue([System.Drawing.Point]::new($x, 0))
      $q.Enqueue([System.Drawing.Point]::new($x, $ph - 1))
    }
    for ($y = 0; $y -lt $ph; $y++) {
      $q.Enqueue([System.Drawing.Point]::new(0, $y))
      $q.Enqueue([System.Drawing.Point]::new($pw - 1, $y))
    }
    while ($q.Count -gt 0) {
      $pt = $q.Dequeue()
      [int]$px = $pt.X
      [int]$py = $pt.Y
      if ($px -lt 0 -or $px -ge $pw -or $py -lt 0 -or $py -ge $ph) { continue }
      if ($visited[$px, $py]) { continue }
      $visited[$px, $py] = $true
      $c = $bmp.GetPixel($px, $py)
      $mx = [Math]::Max($c.R, [Math]::Max($c.G, $c.B))
      $mn = [Math]::Min($c.R, [Math]::Min($c.G, $c.B))
      if ($mn -gt 215 -and ($mx - $mn) -lt 26) {
        $bmp.SetPixel($px, $py, [System.Drawing.Color]::FromArgb(0, $c.R, $c.G, $c.B))
        $q.Enqueue([System.Drawing.Point]::new($px + 1, $py))
        $q.Enqueue([System.Drawing.Point]::new($px - 1, $py))
        $q.Enqueue([System.Drawing.Point]::new($px, $py + 1))
        $q.Enqueue([System.Drawing.Point]::new($px, $py - 1))
      }
    }
  }

  # Find tight non-transparent bounding box
  $minX = $pw; $minY = $ph; $maxX = -1; $maxY = -1
  for ($y = 0; $y -lt $ph; $y++) {
    for ($x = 0; $x -lt $pw; $x++) {
      $c = $bmp.GetPixel($x, $y)
      if ($c.A -gt 28) {
        if ($x -lt $minX) { $minX = $x }
        if ($x -gt $maxX) { $maxX = $x }
        if ($y -lt $minY) { $minY = $y }
        if ($y -gt $maxY) { $maxY = $y }
      }
    }
  }

  if ($maxX -le $minX -or $maxY -le $minY) {
    $minX = 0; $minY = 0; $maxX = $pw - 1; $maxY = $ph - 1
  }

  $cw = $maxX - $minX + 1
  $ch = $maxY - $minY + 1

  $targetScale = 1.0
  $longSide = [Math]::Max($cw, $ch)
  if ($longSide -lt 360) {
    $targetScale = 360.0 / $longSide
  } elseif ($longSide -gt 640) {
    $targetScale = 640.0 / $longSide
  }

  $outW = [Math]::Max(1, [int][Math]::Round($cw * $targetScale))
  $outH = [Math]::Max(1, [int][Math]::Round($ch * $targetScale))

  $final = [System.Drawing.Bitmap]::new($outW, $outH, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($final)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.DrawImage($bmp, (New-Object System.Drawing.Rectangle 0, 0, $outW, $outH), (New-Object System.Drawing.Rectangle $minX, $minY, $cw, $ch), [System.Drawing.GraphicsUnit]::Pixel)
  $g.Dispose()
  $bmp.Dispose()

  $final.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
  $final.Dispose()
  Write-Host "$($entry.Value) -> $($outW)x$($outH) (cropped $($pw)x$($ph) -> $($cw)x$($ch))"
}
