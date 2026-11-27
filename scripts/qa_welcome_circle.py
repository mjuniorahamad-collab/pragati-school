from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from io import BytesIO
from PIL import Image
import json, math, os

ROOT=Path(__file__).resolve().parents[1]
QA_IMAGES=Path(os.environ.get('QA_SCREENSHOT_DIR', str(ROOT/'qa')))
QA_IMAGES.mkdir(parents=True, exist_ok=True)
BASE=os.environ.get('SITE_BASE_URL','http://127.0.0.1:5174').rstrip('/')
PREFIX=os.environ.get('QA_PREFIX','circle-')
widths=[320,360,390,480,640,641,700,760,820,900,1024,1150,1280,1440,1920]
results=[];errors=[]
# Manually reviewed regions in the unmodified square N15 source. These are
# framing checks, not automatic face recognition or identification.
regions={
    'visible_face':[.36,.18,.71,.39],
    'drawing_hand_and_pencil':[.23,.42,.59,.66],
    'central_artwork':[.34,.59,.58,.74],
}
for name,(left,top,right,bottom) in regions.items():
    assert all(math.hypot(x-.5,y-.5)<.47 for x in [left,right] for y in [top,bottom]),name

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000},reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    for width in widths:
        page.set_viewport_size({'width':width,'height':1000})
        page.goto(BASE+'/#welcome-to-pragati',wait_until='networkidle')
        page.evaluate('document.fonts.ready')
        circle=page.locator('.v2-welcome-circle')
        expect(circle).to_have_count(1);expect(circle).to_be_visible()
        circle.locator('img').evaluate('i=>i.decode()')
        geometry=circle.evaluate('''e=>{
          const r=e.getBoundingClientRect(),s=getComputedStyle(e),i=e.querySelector('img'),ir=i.getBoundingClientRect();
          const c=e.parentElement.querySelector('figcaption').getBoundingClientRect();
          return {width:innerWidth,w:r.width,h:r.height,x:r.x,right:r.right,borderRadius:s.borderRadius,
            overflow:s.overflow,border:s.borderWidth,shadow:s.boxShadow,captionGap:c.top-r.bottom,
            source:i.currentSrc,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight,
            imageWidth:ir.width,imageHeight:ir.height,imageFit:getComputedStyle(i).objectFit,
            imageTransform:getComputedStyle(i).transform,animation:getComputedStyle(i).animationName,
            pageOverflow:document.documentElement.scrollWidth-innerWidth};
        }''')
        assert abs(geometry['w']-geometry['h'])<.5 and geometry['borderRadius']=='50%',geometry
        assert geometry['x']>=0 and geometry['right']<=width+1 and geometry['pageOverflow']<=1,geometry
        assert geometry['captionGap']>=14,geometry
        assert geometry['border']=='0px' and geometry['shadow']=='none',geometry
        assert 'n15-' in geometry['source'] and geometry['naturalWidth']==geometry['naturalHeight'],geometry
        assert geometry['imageFit']=='contain' and abs(geometry['imageWidth']-geometry['imageHeight'])<.5,geometry
        assert geometry['imageTransform']=='none' and geometry['animation']=='none',geometry
        results.append(geometry)
        if width in [390,820,1440]:
            page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
            bounds=page.locator('#welcome-to-pragati').evaluate('e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}}')
            shot=Image.open(BytesIO(page.screenshot(full_page=True)))
            shot.crop(tuple(round(v) for v in [bounds['x'],bounds['y'],bounds['x']+bounds['w'],bounds['y']+bounds['h']])).save(QA_IMAGES/f'{PREFIX}welcome-{width}.png')
    page.set_viewport_size({'width':1440,'height':1000})
    page.goto(BASE+'/#welcome-to-pragati',wait_until='networkidle')
    link=page.locator('.v2-welcome-photo-link');link.hover()
    assert link.locator('img').evaluate('e=>getComputedStyle(e).transform')=='none'
    link.focus()
    assert link.locator('.v2-welcome-circle').evaluate('e=>getComputedStyle(e).outlineWidth')=='2px'
    page.keyboard.press('Enter')
    expect(page.locator('.photo-dialog')).to_be_visible()
    expect(page.locator('#photo-dialog-title')).to_have_text('One thoughtful line at a time')
    assert 'n15-' in page.locator('.lightbox-image').get_attribute('src')
    page.keyboard.press('Escape');expect(page.locator('.photo-dialog')).not_to_be_visible()
    assert page.evaluate('document.body.style.overflow')==''
    browser.close()
assert not errors,errors
report={'base_url':BASE,'viewport_checks':results,'photo_id':'N15','framing_regions':regions,'framing_regions_inside_mask':True,'one_circular_photo_accent':True,'caption_outside_circle':True,'hover_preserves_framing':True,'keyboard_opens_full_correct_photo':True,'javascript_errors':errors}
(ROOT/'qa'/f'{PREFIX}welcome-audit.json').write_text(json.dumps(report,indent=2)+'\n')
print(f'PASS: one perfectly circular welcome photo at {len(widths)} widths (320–1920px), including mobile.')
print('PASS: caption stays outside; reviewed face, drawing hand and central artwork fit inside the mask; no image stretching, zoom, spin, border or glow.')
print('PASS: visible keyboard focus opens the correct full school photograph; Escape closes cleanly. No JavaScript errors.')
