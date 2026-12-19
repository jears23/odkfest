# Verkleint één foto naar max 1600px (JPEG, kwaliteit 78) voor de website.
# Gebruik: powershell -NoProfile -File resize.ps1 -src "C:\pad\foto.jpg" -out "C:\...\odkfest\img\naam.jpg"
param([Parameter(Mandatory)][string]$src,[Parameter(Mandatory)][string]$out,[int]$max=1600,[long]$q=78)
Add-Type -AssemblyName System.Drawing
$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), $q
$img = [Drawing.Image]::FromFile($src)
$s = [Math]::Min(1.0, $max / [Math]::Max($img.Width,$img.Height))
$w=[int]($img.Width*$s); $h=[int]($img.Height*$s)
$bmp = New-Object Drawing.Bitmap $w,$h
$g=[Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode='HighQualityBicubic'; $g.DrawImage($img,0,0,$w,$h)
$bmp.Save($out,$codec,$ep); $g.Dispose(); $bmp.Dispose(); $img.Dispose()
"{0}  {1}x{2}  {3} KB" -f (Split-Path $out -Leaf),$w,$h,[int]((Get-Item $out).Length/1KB)
