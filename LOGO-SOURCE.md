# Pragati school logo — source and processing

The user supplied a Google Images screenshot showing this exact logo and explicitly asked for it to be extracted and implemented on the website. The user also approved publishing the latest website version to the existing production address.

## Authentic source

- School page: https://www.facebook.com/pragatiseniorsecondaryschool/
- Page title in previously saved public metadata: **Pragati Senior Secondary School Kandhla | Kandhla**.
- The original published profile-image asset was downloaded from the `og:image` URL in the saved school-page metadata. It visually matches the user's screenshot: red/yellow shield, current school name around the outside, and Kandhla / district Shamli wording.
- The published asset is **373 × 370 pixels**. It is sufficient for the implemented 42–84px identity placements; no larger-resolution source is claimed.
- Unmodified download: `research/logo/school-facebook-original.jpg`.
- Exact source URL, source HTML location, checksum and output checksums: `research/logo/source.json`.
- The logo's historic inner wording **“Pragati Public School”** is preserved as part of the authentic artwork. Website text continues to use the user-confirmed current name **Pragati Senior Secondary School**.

## Processing

- The original pixels were placed, without upscaling, on a white 400 × 400 canvas to add safe space around the outer lettering.
- No AI generation, tracing, recolouring, invented lettering or artwork redesign was used.
- Lossless WebP variants at 96, 192 and 400px serve responsive identity placements. The PNG master is also retained.
- Browser and Apple touch icons use the complete logo, resized with Lanczos resampling. The legacy SVG favicon now embeds the authentic logo rather than the old illustrative crest.
- Automated checks compare the original source pixels with the master and the lossless WebP. The artwork fits inside the round presentation without clipping the outer lettering.

## Implementation

The authentic logo is used in the header, footer, mobile navigation and the Our School identity section. The previous illustrative crest and faint crest watermarks have been removed from application markup. The decorative curiosity/character/community seal remains a separate, previously approved editorial motif; it is not presented as the school's logo.

Publication permission is based on the user's explicit request and prior school-asset permission; no independent ownership/licence verification is claimed.

## V2.6 transparent header derivative

The original downloaded raster, padded master, white-backed WebP variants and browser/touch icons above remain unchanged. A separate transparent derivative now serves the header and mobile menu; the footer and Our School identity section retain their original white backing for legibility.

- Reproducible processing: `scripts/prepare_logo_transparency.py`.
- Derivative provenance, checksums and measured preservation: `research/logo/transparency.json`.
- The complete connected central crest is protected, including its white book pages and lettering: **51,243 pixels retain their exact RGB values and full opacity**.
- Strong outer lettering also retains its exact RGB values and opacity. Only the outside white matte and soft outside edge pixels are processed; edge colours are unmatted to avoid a white halo on the cream header.
- Re-compositing the transparent 400px master on white differs from the preserved original by at most **2 levels out of 255 per channel**. The small difference is outside the protected artwork and comes from removing near-white background noise/rounding.
- Output remains a raster at the same source canvas dimensions. No upscaling, generative reconstruction, vector tracing, new lettering or redesign was used.
- New output family: `public/assets/pragati-school-logo-transparent-{96,192,400}.webp` and `pragati-school-logo-transparent-400.png`.

The updated transparency is a display derivative, not a claim that the school supplied a transparent/vector master.
