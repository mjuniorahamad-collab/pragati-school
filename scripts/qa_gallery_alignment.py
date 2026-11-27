from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from PIL import Image
from io import BytesIO
import json, os

ROOT=Path(__file__).resolve().parents[1]
QA_IMAGES=Path(os.environ.get('QA_SCREENSHOT_DIR', str(ROOT/'qa')))
QA_IMAGES.mkdir(parents=True, exist_ok=True)
BASE=os.environ.get('SITE_BASE_URL','http://127.0.0.1:5174').rstrip('/')
PREFIX=os.environ.get('QA_PREFIX','')
results=[]
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1100},reduced_motion='reduce')
    for width in [320,360,390,480,640,700,760,820,900,1024,1280,1440,1920]:
        page.set_viewport_size({'width':width,'height':1100})
        page.goto(BASE+'/#school-life',wait_until='networkidle')
        # Same-document hash navigation preserves the already-minimized toolbar.
        minimize=page.get_by_role('button',name='Minimize design comparison')
        if minimize.count(): minimize.click()
        frames=page.locator('.v2-moment-image')
        assert frames.count()==3
        rects=frames.evaluate_all('els=>els.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})')
        assert all(abs(r['width']-r['height'])<1 for r in rects),(width,'not square',rects)
        assert max(r['width'] for r in rects)-min(r['width'] for r in rects)<1,(width,'unequal widths',rects)
        assert max(r['height'] for r in rects)-min(r['height'] for r in rects)<1,(width,'unequal heights',rects)
        if width>640:
            assert max(r['y'] for r in rects)-min(r['y'] for r in rects)<1,(width,'unequal top edges',rects)
            gap1=rects[1]['x']-rects[0]['x']-rects[0]['width']
            gap2=rects[2]['x']-rects[1]['x']-rects[1]['width']
            assert abs(gap1-gap2)<1,(width,'unequal gaps',gap1,gap2)
        else:
            assert max(r['x'] for r in rects)-min(r['x'] for r in rects)<1,(width,'unequal left edges',rects)
            assert rects[0]['y']<rects[1]['y']<rects[2]['y']
        for image in page.locator('.v2-moment-image img').all():
            image.scroll_into_view_if_needed();image.evaluate('(i)=>i.decode()')
            geometry=image.evaluate('i=>{const r=i.getBoundingClientRect();return {width:r.width,height:r.height,naturalWidth:i.naturalWidth,naturalHeight:i.naturalHeight,transform:getComputedStyle(i).transform}}')
            assert abs(geometry['width']-geometry['height'])<1
            assert geometry['naturalWidth']==geometry['naturalHeight']
            assert geometry['transform']=='none'
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        results.append({'width':width,'layout':'single-column' if width<=640 else 'three-equal-columns','frames':rects,'passed':True})
        if width in [390,820,1440]:
            # Crop a full-page capture made at scroll zero. An element screenshot
            # taller than the viewport can otherwise paint fixed headers midway
            # through the section and even reveal an off-screen skip link.
            page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
            page.wait_for_timeout(100)
            bounds=page.locator('#school-life').evaluate('e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}}')
            capture=Image.open(BytesIO(page.screenshot(full_page=True)))
            capture.crop((round(bounds['x']),round(bounds['y']),round(bounds['x']+bounds['w']),round(bounds['y']+bounds['h']))).save(QA_IMAGES/f'{PREFIX}aligned-gallery-{width}.png')
    page.set_viewport_size({'width':1440,'height':1100})
    page.goto(BASE+'/#school-life',wait_until='networkidle')
    photo=page.locator('.v2-life-moment').first
    photo.hover();page.wait_for_timeout(850)
    assert photo.locator('img').evaluate('e=>getComputedStyle(e).transform')=='none'
    expect(page.locator('.v2-life-moment h3')).to_have_text(['Decorating diyas together.','Games in our courtyard.','Gandhi Jayanti, in colour.'])
    photo.focus();page.keyboard.press('Enter')
    expect(page.locator('.photo-dialog')).to_be_visible()
    expect(page.locator('#photo-dialog-title')).to_have_text('Small details, big imagination')
    page.keyboard.press('Escape')
    expect(page.locator('.photo-dialog')).not_to_be_visible()
    browser.close()
(ROOT/'qa'/f'{PREFIX}gallery-alignment-audit.json').write_text(json.dumps({'base_url':BASE,'viewport_checks':results,'hover_preserves_framing':True,'keyboard_opens_correct_photo':True},indent=2))
print(f'PASS: all three frames are square, equally sized and consistently aligned at {len(results)} widths.')
print('PASS: square source photographs are not stretched or cropped by the new frames; hover preserves framing.')
print('PASS: school-specific captions and keyboard photo-viewer interaction.')
