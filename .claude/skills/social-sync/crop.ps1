# Snijdt een stuk uit een afbeelding en bewaart het als JPEG (max $max px breed).
# Gebruik: powershell -NoProfile -File crop.ps1 -src <bron> -out <doel.jpg> -x 180 -y 270 -w 720 -h 720
# Voor ODK-artiestposters (1080x1440): -x 180 -y 270 -w 720 -h 720 geeft de foto in het hart,
# zonder datum bovenaan en zonder naamwolk onderaan. Uit een strook van meerdere posters naast
# elkaar: tel per poster 1080 bij x op.
param([Parameter(Mandatory)][string]$src,[Parameter(Mandatory)][string]$out,[int]$x,[int]$y,[int]$w,[int]$h,[int]$max=800,[long]$q=82)
Add-Type -AssemblyName System.Drawing
$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), $q
$img = [Drawing.Image]::FromFile($src)
$s = [Math]::Min(1.0, $max / $w)
$ow=[int]($w*$s); $oh=[int]($h*$s)
$bmp = New-Object Drawing.Bitmap $ow,$oh
$g=[Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode='HighQualityBicubic'
$g.DrawImage($img,(New-Object Drawing.Rectangle 0,0,$ow,$oh),(New-Object Drawing.Rectangle $x,$y,$w,$h),[Drawing.GraphicsUnit]::Pixel)
$bmp.Save($out,$codec,$ep); $g.Dispose(); $bmp.Dispose(); $img.Dispose()
"{0}  {1}x{2}  {3} KB" -f (Split-Path $out -Leaf),$ow,$oh,[int]((Get-Item $out).Length/1KB)
