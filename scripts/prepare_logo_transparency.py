"""Derive a transparent header logo from the preserved authentic raster.

Only remove the outside white matte. Keep the connected central crest and its
internal white book/text pixels fully opaque. No AI, tracing, recolouring or
artwork replacement. Original V2.5 assets remain untouched for the footer/icons.
"""
from collections import deque
from pathlib import Path
from PIL import Image
import hashlib
import json

ROOT = Path(__file__).resolve().parents[1]
source = ROOT / 'public/assets/pragati-school-logo-400.png'
original = Image.open(source).convert('RGB')
assert original.size == (400, 400)
pixels = list(original.get_flattened_data() if hasattr(original, 'get_flattened_data') else original.getdata())
width, height = original.size

# The main shield is the continuous coloured component at this seed. Restrict
# component discovery to its central area, never the outer school-name lettering.
seed = (200, 120)
component = bytearray(width * height)
queue = deque([seed])
component[seed[1] * width + seed[0]] = 1
while queue:
    x, y = queue.popleft()
    for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (1, 1), (-1, 1), (1, -1)):
        nx, ny = x + dx, y + dy
        if not (55 <= nx < 345 and 70 <= ny < 325):
            continue
        i = ny * width + nx
        if not component[i] and min(pixels[i]) < 225:
            component[i] = 1
            queue.append((nx, ny))

# Fill the enclosed crest, including its genuine white paper and lettering.
outside = bytearray(width * height)
outside[0] = 1
queue = deque([(0, 0)])
while queue:
    x, y = queue.popleft()
    for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        nx, ny = x + dx, y + dy
        if not (0 <= nx < width and 0 <= ny < height):
            continue
        i = ny * width + nx
        if not component[i] and not outside[i]:
            outside[i] = 1
            queue.append((nx, ny))
protected = [not x for x in outside]
assert 30000 < sum(protected) < 65000, sum(protected)

rgba = []
for rgb, preserve in zip(pixels, protected):
    if preserve or min(rgb) <= 210:
        rgba.append((*rgb, 255))
        continue
    alpha = max(0, min(255, round((253 - min(rgb)) * 255 / 43)))
    if not alpha:
        rgba.append((0, 0, 0, 0))
    else:
        # Undo the original white matte only on the soft exterior edge pixels.
        # Compositing over white reconstructs the original to rounding precision.
        channels = tuple(max(0, min(255, round(255 * (c - 255 + alpha) / alpha))) for c in rgb)
        rgba.append((*channels, alpha))

transparent = Image.new('RGBA', original.size)
transparent.putdata(rgba)
assets = ROOT / 'public/assets'
master = assets / 'pragati-school-logo-transparent-400.png'
transparent.save(master, optimize=True)
outputs = [master]
for size in (96, 192, 400):
    path = assets / f'pragati-school-logo-transparent-{size}.webp'
    image = transparent if size == 400 else transparent.resize((size, size), Image.Resampling.LANCZOS)
    image.save(path, format='WEBP', lossless=True, method=6, exact=True)
    outputs.append(path)

mask = Image.new('L', original.size)
mask.putdata([255 if x else 0 for x in protected])
mask_path = ROOT / 'research/logo/protected-crest-mask.png'
mask.save(mask_path, optimize=True)
composite = Image.new('RGBA', original.size, 'white')
composite.alpha_composite(transparent)
white = composite.convert('RGB')
white_pixels = list(white.get_flattened_data() if hasattr(white, 'get_flattened_data') else white.getdata())
max_error = max(abs(a - b) for p, q in zip(pixels, white_pixels) for a, b in zip(p, q))
assert max_error <= 3, max_error
assert all(rgba[i] == (*pixels[i], 255) for i, yes in enumerate(protected) if yes)
assert all(rgba[i] == (*pixels[i], 255) for i, rgb in enumerate(pixels) if min(rgb) <= 210)
record = {
    'source': source.relative_to(ROOT).as_posix(),
    'source_sha256': hashlib.sha256(source.read_bytes()).hexdigest(),
    'source_dimensions': list(original.size),
    'method': 'Remove outside white matte; retain source RGB in the complete central crest and all strong outer lettering; unmatte soft outside edges only.',
    'original_assets_modified': False,
    'ai_generated_or_redrawn': False,
    'core_artwork_recoloured': False,
    'protected_crest_pixels': sum(protected),
    'protected_mask': mask_path.relative_to(ROOT).as_posix(),
    'protected_mask_bbox': list(mask.getbbox()),
    'protected_crest_exact_rgb_and_opacity': True,
    'strong_outer_lettering_exact_rgb_and_opacity': True,
    'maximum_rgb_error_when_recomposited_on_white': max_error,
    'transparent_pixels': sum(x[3] == 0 for x in rgba),
    'outputs': {p.relative_to(ROOT).as_posix(): {'bytes': p.stat().st_size, 'sha256': hashlib.sha256(p.read_bytes()).hexdigest()} for p in outputs},
    'usage': 'Transparent assets: header/mobile menu only. Original white-backed assets: footer, school-identity section and browser/touch icons.'
}
(ROOT / 'research/logo/transparency.json').write_text(json.dumps(record, indent=2) + '\n')
print(json.dumps(record, indent=2))
