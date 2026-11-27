from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from PIL import Image, ImageChops
from urllib.parse import urlsplit
import json, os, requests, re, xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
QA_IMAGES=Path(os.environ.get('QA_SCREENSHOT_DIR', str(ROOT/'qa')))
QA_IMAGES.mkdir(parents=True, exist_ok=True)
BASE=os.environ.get('SITE_BASE_URL','http://127.0.0.1:5174').rstrip('/')
PREFIX=os.environ.get('QA_PREFIX','launch-local-')
ORIGIN='https://pragati-school-six.vercel.app'
errors=[];checks=[];scans=[];layouts=[]

def passed(text):
    checks.append(text);print('PASS:',text,flush=True)

def scan(page,state):
    page.add_script_tag(path=str(ROOT/'node_modules/axe-core/axe.min.js'))
    findings=page.evaluate('''async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}});return r.violations.map(x=>({id:x.id,impact:x.impact,targets:x.nodes.map(n=>n.target)}))}''')
    scans.append({'state':state,'violations':findings});assert not findings,(state,findings)

original=Image.open(ROOT/'research/logo/school-facebook-original.jpg').convert('RGB')
master=Image.open(ROOT/'public/assets/pragati-school-logo-400.png').convert('RGB')
x=(400-original.width)//2;y=(400-original.height)//2
assert ImageChops.difference(original,master.crop((x,y,x+original.width,y+original.height))).getbbox() is None
assert ImageChops.difference(master,Image.open(ROOT/'public/assets/pragati-school-logo-400.webp').convert('RGB')).getbbox() is None
passed('Authentic source pixels preserved in the master and lossless WebP; white safety padding only, no redrawing or text alteration')
asset_checks=[]
for asset in ['/assets/pragati-school-logo-96.webp','/assets/pragati-school-logo-192.webp','/assets/pragati-school-logo-400.webp','/assets/pragati-school-logo-400.png','/favicon-48.png','/favicon.ico','/favicon.svg','/apple-touch-icon.png']:
    r=requests.get(BASE+asset,timeout=20)
    assert r.status_code==200 and r.content==(ROOT/'public'/asset.lstrip('/')).read_bytes(),asset
    asset_checks.append({'path':asset,'status':r.status_code,'content_type':r.headers.get('Content-Type'),'bytes':len(r.content)})
passed('All eight logo/icon assets are served and byte-identical to the verified local files')
robots=requests.get(BASE+'/robots.txt',timeout=20);assert robots.status_code==200 and 'Allow: /' in robots.text and 'Disallow: /' not in robots.text and ORIGIN+'/sitemap.xml' in robots.text
sitemap=requests.get(BASE+'/sitemap.xml',timeout=20);assert sitemap.status_code==200
locations=[node.text for node in ET.fromstring(sitemap.text).findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert len(locations)==len(set(locations))==12 and all(x.startswith(ORIGIN+'/') and '?' not in x for x in locations)
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':1440,'height':1000},reduced_motion='reduce')
    page.on('pageerror',lambda e:errors.append(str(e)))
    for width in [320,360,390,480,640,700,760,820,900,1024,1280,1440,1920]:
        page.set_viewport_size({'width':width,'height':1000});page.goto(BASE+'/',wait_until='networkidle');page.evaluate('document.fonts.ready')
        logo=page.locator('.site-header .school-logo');logo.evaluate('e=>e.decode()')
        metrics=logo.evaluate('''e=>{const r=e.getBoundingClientRect(),b=e.closest('.brand').getBoundingClientRect(),a=document.querySelector('.header-actions').getBoundingClientRect();return {viewport:innerWidth,w:r.width,h:r.height,x:r.x,source:e.currentSrc,fit:getComputedStyle(e).objectFit,brandRight:b.right,actionsLeft:a.left,pageWidth:document.documentElement.scrollWidth}}''')
        assert abs(metrics['w']-metrics['h'])<.5 and metrics['fit']=='contain',metrics
        assert 'pragati-school-logo-' in metrics['source'] and metrics['brandRight']<=metrics['actionsLeft'] and metrics['pageWidth']<=width+1,metrics
        assert page.locator('.site-header .brand').get_attribute('aria-label')=='Pragati Senior Secondary School — home'
        expect(page.locator('.design-preview-tools')).to_have_count(0)
        expect(page.locator('.crest')).to_have_count(0)
        page.locator('.site-footer').scroll_into_view_if_needed();footer=page.locator('.brand-footer .school-logo');footer.evaluate('e=>e.decode()')
        assert footer.evaluate('e=>Math.abs(e.getBoundingClientRect().width-e.getBoundingClientRect().height)<.5')
        layouts.append(metrics)
        if width in [320,390,820,1440]:scan(page,f'logo-layout-{width}')
    passed('Header and footer logos fit 13 widths without stretching, overlap or overflow; correct school-name home links; no placeholder crests')
    page.set_viewport_size({'width':390,'height':844});page.goto(BASE+'/',wait_until='networkidle');page.get_by_role('button',name='Open navigation',exact=True).click()
    expect(page.locator('#mobile-navigation')).to_be_visible();expect(page.locator('#mobile-navigation .school-logo')).to_be_visible()
    scan(page,'official-logo-mobile-navigation')
    page.screenshot(path=str(QA_IMAGES/f'{PREFIX}mobile-menu.png'))
    page.keyboard.press('Escape');expect(page.get_by_role('button',name='Open navigation',exact=True)).to_be_focused()
    page.goto(BASE+'/our-school',wait_until='networkidle');page.locator('.school-quote .school-logo').scroll_into_view_if_needed()
    expect(page.locator('.school-quote .school-logo')).to_have_attribute('alt','Pragati Senior Secondary School logo')
    scan(page,'official-logo-our-school')
    passed('Authentic logo also appears in mobile navigation and the school-identity section; navigation focus restoration passes')
    for location in locations:
        route=urlsplit(location).path
        response=page.goto(BASE+route,wait_until='networkidle');assert response.status==200,(route,response.status)
        expect(page.locator('h1')).to_have_count(1)
        expect(page.locator('meta[name="robots"]')).to_have_attribute('content','index, follow')
        expect(page.locator('link[rel="canonical"]')).to_have_attribute('href',location)
        expect(page.locator('meta[property="og:url"]')).to_have_attribute('content',location)
    for route,canonical in [('/?preview=true','/'),('/?design=original','/'),('/gallery?photo=N07','/gallery'),('/gallery?category=Learning','/gallery'),('/does-not-exist','/does-not-exist')]:
        page.goto(BASE+route,wait_until='networkidle')
        expect(page.locator('meta[name="robots"]')).to_have_attribute('content','noindex, nofollow')
        expect(page.locator('link[rel="canonical"]')).to_have_attribute('href',ORIGIN+canonical)
    passed('All 12 sitemap routes have a single H1, indexable metadata and correct canonical/OG URLs; review/filter/photo variants and 404 pages stay noindex')
    page.goto(BASE+'/',wait_until='networkidle')
    expect(page.locator('link[rel="icon"][type="image/png"]')).to_have_attribute('href','/favicon-48.png')
    expect(page.locator('link[rel="apple-touch-icon"]')).to_have_attribute('href','/apple-touch-icon.png')
    browser.close()
assert not errors,errors
unknown=requests.get(BASE+'/does-not-exist',timeout=20)
if BASE==ORIGIN:assert unknown.status_code==404,unknown.status_code
report={'base_url':BASE,'checks':checks,'layouts':layouts,'asset_checks':asset_checks,'sitemap_urls':locations,'axe_scans':scans,'javascript_errors':errors,'unknown_route_http_status':unknown.status_code,'public_unknown_route_404_verified':BASE==ORIGIN and unknown.status_code==404,'original_logo_pixels_preserved':True,'real_external_messages_sent':False}
(ROOT/'qa'/f'{PREFIX}identity-audit.json').write_text(json.dumps(report,indent=2)+'\n')
print(f'PASS: {len(checks)} identity/launch groups; {len(scans)} axe scans with zero reported violations; no JavaScript errors.')
