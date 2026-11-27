from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from urllib.parse import urlsplit, parse_qs
from io import BytesIO
from PIL import Image
import json, os

ROOT = Path(__file__).resolve().parents[1]
QA_IMAGES=Path(os.environ.get('QA_SCREENSHOT_DIR', str(ROOT/'qa')))
QA_IMAGES.mkdir(parents=True, exist_ok=True)
BASE = os.environ.get('SITE_BASE_URL', 'http://127.0.0.1:5174').rstrip('/')
PREFIX = os.environ.get('QA_PREFIX', 'polish-')
checks, errors, axe_scans, widths = [], [], [], []

def passed(text):
    checks.append(text)
    print('PASS:', text, flush=True)

def scan(page, label):
    page.add_script_tag(path=str(ROOT/'node_modules/axe-core/axe.min.js'))
    violations = page.evaluate('''async()=>{
      const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
      return result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}));
    }''')
    axe_scans.append({'state':label,'violations':violations})

def capture_section(page, selector, filename):
    section=page.locator(selector)
    section.scroll_into_view_if_needed()
    for image in section.locator('img').all():
        image.evaluate('i=>i.decode()')
    page.evaluate('window.scrollTo({top:0,behavior:"instant"})')
    page.wait_for_timeout(80)
    box=section.evaluate('e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height}}')
    image=Image.open(BytesIO(page.screenshot(full_page=True)))
    image.crop(tuple(round(v) for v in [box['x'],box['y'],box['x']+box['w'],box['y']+box['h']])).save(QA_IMAGES/filename)

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce')
    page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    for suffix in ['/', '/?design=original', '/?preview=false']:
        page.goto(BASE+suffix,wait_until='networkidle')
        expect(page.locator('.design-preview-tools')).to_have_count(0)
    page.goto(BASE+'/?preview=true',wait_until='networkidle')
    expect(page.get_by_role('navigation',name='Compare homepage designs')).to_be_visible()
    page.get_by_role('navigation',name='Compare homepage designs').get_by_role('link',name='Original',exact=True).click()
    expect(page.locator('.home-page')).to_be_visible()
    assert 'preview=true' in page.url
    page.get_by_role('navigation',name='Compare homepage designs').get_by_role('link',name='V2',exact=True).click()
    expect(page.locator('.home-v2')).to_be_visible()
    assert 'preview=true' in page.url
    passed('Default parent-facing view is free of review controls; query-gated comparison preserves review mode')

    for width in [320,360,390,480,640,700,760,820,900,1024,1280,1440,1920]:
        page.set_viewport_size({'width':width,'height':1100})
        page.goto(BASE+'/',wait_until='networkidle');page.evaluate('document.fonts.ready')
        result=page.evaluate('''()=>{
          function rect(e){const r=e.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}}
          const cover=document.querySelector('.v2-campus-cover'), portrait=document.querySelector('.v2-hero-portrait');
          const inCard=(e,card)=>{
            const r=rect(e),c=rect(card);return !r.w || (r.x>=c.x-1 && r.right<=c.right+1 && r.y>=c.y-1 && r.bottom<=c.bottom+1 && e.scrollWidth<=r.w+1);
          };
          const captionElements=[...portrait.querySelectorAll('.v2-portrait-caption > span,.v2-portrait-caption > strong')].filter(e=>e.getBoundingClientRect().width);
          return {width:innerWidth,cover:rect(cover),portrait:rect(portrait),portraitPhoto:rect(portrait.querySelector('img')),
            captionsFit:captionElements.every(e=>inCard(e,portrait))&&inCard(cover.querySelector('.v2-campus-caption'),cover),
            gradient:getComputedStyle(cover,'::after').backgroundImage,
            overflow:document.documentElement.scrollWidth-innerWidth};
        }''')
        assert result['overflow']<=1 and result['captionsFit'],result
        if width<=640:
            assert result['portrait']['y']>=result['cover']['bottom']+20,result
            assert abs(result['portraitPhoto']['w']-result['portraitPhoto']['h'])<1,result
        assert '0.92' in result['gradient'],result
        widths.append(result)
    passed('Hero captions stay inside their cards at 13 widths; mobile cards stack and the second photograph retains its full square framing')

    page.set_viewport_size({'width':1440,'height':1000})
    for route in ['/', '/admissions','/contact','/updates','/privacy']:
        page.goto(BASE+route,wait_until='networkidle')
        links=page.locator('a[href*="wa.me"]').evaluate_all('els=>els.map(e=>({href:e.href,target:e.target,rel:e.rel}))')
        assert links
        for link in links:
            parsed=urlsplit(link['href'])
            assert parsed.hostname=='wa.me' and parsed.path=='/918909513642'
            assert link['target']=='_blank' and 'noreferrer' in link['rel']
        assert page.locator('form').count()==0
        scan(page,'desktop'+route)
    page.goto(BASE+'/contact',wait_until='networkidle')
    for reason,phrase in [('Admissions','admissions'),('A school visit','arranging a school visit'),('General enquiries','question')]:
        page.get_by_role('button',name=reason,exact=True).click()
        href=page.locator('.contact-whatsapp a').get_attribute('href')
        assert phrase in parse_qs(urlsplit(href).query)['text'][0]
    assert page.locator('.contact-phones a').evaluate_all('els=>els.map(e=>e.getAttribute("href"))')==['tel:+918909513642','tel:+916396686320']
    passed('WhatsApp uses the explicitly approved primary number, preserves phone order and prepares appropriate drafts without sending anything')

    stories=[('diwali-creativity-and-celebration','N08',4),('science-exhibition-student-ideas','P03',2),('a-new-chapter-in-sports','N10',3),('gandhi-jayanti-creative-learning','N03',4)]
    for slug,photo,count in stories:
        route='/updates/'+slug
        page.goto(BASE+route,wait_until='networkidle')
        opener=page.locator('.article-photo-open')
        opener.scroll_into_view_if_needed();scroll=page.evaluate('scrollY')
        opener.click();expect(page.locator('.photo-dialog')).to_be_visible()
        assert urlsplit(page.url).path==route
        assert parse_qs(urlsplit(page.url).query)['photo'][0]==photo
        expect(page.locator('.lightbox-top')).to_contain_text(f'01 / {count:02d}')
        first_src=page.locator('.lightbox-image').get_attribute('src')
        page.keyboard.press('ArrowLeft')
        expect(page.locator('.lightbox-top')).to_contain_text(f'{count:02d} / {count:02d}')
        page.keyboard.press('ArrowRight')
        # React Router commits the keyboard-driven query update asynchronously.
        expect(page.locator('.lightbox-image')).to_have_attribute('src',first_src)
        for _ in range(6):
            page.keyboard.press('Tab')
            assert page.evaluate("Boolean(document.activeElement.closest('.photo-dialog'))")
        scan(page,'story-viewer-'+slug)
        page.keyboard.press('Escape');expect(page.locator('.photo-dialog')).not_to_be_visible()
        expect(opener).to_be_focused()
        assert abs(page.evaluate('scrollY')-scroll)<2
        assert 'photo=' not in page.url and page.evaluate('document.body.style.overflow')==''
    page.goto(BASE+'/updates/diwali-creativity-and-celebration?photo=N09',wait_until='networkidle')
    expect(page.locator('.photo-dialog')).to_be_visible()
    assert 'n09-' in page.locator('.lightbox-image').get_attribute('src')
    page.goto(BASE+'/contact',wait_until='networkidle')
    assert page.evaluate('document.body.style.overflow')==''
    passed('All four stories have in-place photo browsing, wraparound, focus trapping/restoration, deep links and clean scroll-lock teardown')

    # External map can be blocked: the address and directions must still work.
    google_requests=[]
    page.on('request',lambda r:google_requests.append(r.url) if 'google.com' in r.url else None)
    page.route('**/maps?**',lambda route:route.abort())
    page.goto(BASE+'/contact',wait_until='networkidle')
    expect(page.locator('.campus-map-frame iframe')).to_have_count(0)
    assert not google_requests
    page.get_by_role('button',name='Load interactive map').click()
    expect(page.locator('.campus-map-frame iframe')).to_have_count(1)
    frame=page.locator('.campus-map-frame iframe')
    assert '29.3257124' in frame.get_attribute('src') and '77.2630661' in frame.get_attribute('src')
    assert 'Pragati Senior Secondary School' in frame.get_attribute('title')
    expect(page.locator('.map-directions-link')).to_be_visible()
    assert 'ChIJqVZoEEgyDDkRy5qpDH9EBEQ' in page.locator('.map-directions-link').get_attribute('href')
    page.get_by_role('button',name='Close map',exact=True).click()
    expect(page.locator('.campus-map-frame iframe')).to_have_count(0)
    expect(page.get_by_role('button',name='Load interactive map')).to_be_focused()
    page.unroute('**/maps?**')
    passed('Map is opt-in, uses the verified coordinates, unloads on close and retains directions even when Google is blocked')

    page.goto(BASE+'/updates',wait_until='networkidle')
    cards=page.locator('.updates-grid .story-card').evaluate_all('''els=>els.map(e=>{
      const image=e.querySelector('.story-image-link').getBoundingClientRect(),meta=e.querySelector('.story-meta').getBoundingClientRect(),read=e.querySelector('.story-read').getBoundingClientRect();
      return {image:{w:image.width,h:image.height},meta:meta.y,read:read.y,excerpt:!!e.querySelector('p')};
    })''')
    for c in cards: assert abs(c['image']['w']/c['image']['h']-1.6)<.01 and c['excerpt']
    for a,b in [(cards[0],cards[1]),(cards[2],cards[3])]: assert abs(a['meta']-b['meta'])<1 and abs(a['read']-b['read'])<1,(a,b)
    capture_section(page,'.updates-section',f'{PREFIX}updates-grid.png')
    page.goto(BASE+'/',wait_until='networkidle')
    expect(page.locator('.v2-featured-story')).to_have_count(1)
    expect(page.locator('.v2-journal-story')).to_have_count(2)
    expect(page.locator('.v2-journal-excerpt')).to_have_count(2)
    capture_section(page,'.v2-journal',f'{PREFIX}journal-desktop.png')
    passed('Updates grids have matched image ratios, metadata and reading-link baselines; homepage keeps its featured-story hierarchy')

    context.close()
    mobile=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
    page=mobile.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(BASE+'/',wait_until='networkidle')
    expect(page.locator('.contact-dock')).not_to_be_visible()
    page.locator('#school-life').scroll_into_view_if_needed()
    expect(page.locator('.contact-dock')).to_be_visible()
    rect=page.locator('.contact-dock').bounding_box()
    assert rect['x']>=12 and rect['x']+rect['width']<=378 and rect['y']+rect['height']<=844
    assert all(r>=44 for r in page.locator('.contact-dock a').evaluate_all('els=>els.map(e=>e.getBoundingClientRect().height)'))
    page.locator('.site-footer').scroll_into_view_if_needed()
    expect(page.locator('.contact-dock')).not_to_be_visible()
    page.goto(BASE+'/admissions',wait_until='networkidle');expect(page.locator('.contact-dock')).to_be_visible()
    scan(page,'mobile-admissions')
    page.get_by_role('button',name='Open navigation').click()
    expect(page.locator('#mobile-navigation')).to_be_visible()
    expect(page.locator('.contact-dock')).not_to_be_visible()
    page.keyboard.press('Escape');expect(page.locator('.contact-dock')).to_be_visible()
    page.goto(BASE+'/?preview=true',wait_until='networkidle')
    expect(page.locator('.contact-dock')).to_have_count(0)
    page.goto(BASE+'/gallery',wait_until='networkidle');expect(page.locator('.contact-dock')).to_have_count(0)
    passed('Mobile Call/WhatsApp controls have 44px targets and stay away from the first impression, footer, open menus, review mode and gallery browsing')

    page.goto(BASE+'/updates/diwali-creativity-and-celebration?photo=N08',wait_until='networkidle')
    stage=page.locator('.lightbox-stage');initial=page.locator('.lightbox-image').get_attribute('src')
    stage.evaluate('''el=>{
      const start=new Touch({identifier:1,target:el,clientX:200,clientY:280});
      el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[start],changedTouches:[start]}));
      const end=new Touch({identifier:1,target:el,clientX:210,clientY:80});
      el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],changedTouches:[end]}));
    }''')
    assert page.locator('.lightbox-image').get_attribute('src')==initial
    stage.evaluate('''el=>{
      const start=new Touch({identifier:1,target:el,clientX:280,clientY:200});
      el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[start],changedTouches:[start]}));
      const end=new Touch({identifier:1,target:el,clientX:80,clientY:205});
      el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],changedTouches:[end]}));
    }''')
    expect(page.locator('.lightbox-top')).to_contain_text('02 / 04')
    scan(page,'mobile-story-viewer')
    page.screenshot(path=str(QA_IMAGES/f'{PREFIX}story-viewer-mobile.png'))
    page.keyboard.press('Escape')
    passed('Story viewer responds to horizontal swipes without treating vertical scrolling as a photo change')

    for width in [320,390,640]:
        page.set_viewport_size({'width':width,'height':844})
        page.goto(BASE+'/contact',wait_until='networkidle')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),width
        scan(page,f'contact-{width}')
        if width==390:capture_section(page,'#school-map',f'{PREFIX}map-mobile.png')
    page.goto(BASE+'/privacy',wait_until='networkidle')
    expect(page.locator('.legal-content')).to_contain_text('no message is sent until you choose to send it')
    expect(page.locator('.legal-content')).to_contain_text('not loaded until you')
    passed('Contact map fits narrow phones; privacy copy accurately explains WhatsApp handoff and on-demand Google connections')
    mobile.close()

    motion=browser.new_context(viewport={'width':1440,'height':1000},reduced_motion='no-preference')
    page=motion.new_page();page.goto(BASE+'/',wait_until='networkidle')
    seal=page.locator('.v2-growth-emblem > svg').first
    assert seal.evaluate('e=>getComputedStyle(e).animationIterationCount')=='1'
    assert seal.evaluate('e=>getComputedStyle(e).animationName')=='seal-settle'
    page.emulate_media(reduced_motion='reduce')
    assert seal.evaluate('e=>getComputedStyle(e).animationName')=='none'
    expect(page.locator('.v2-reveal-pending')).to_have_count(0)
    passed('Seal has one restrained entrance, never an infinite spin; reduced motion disables animation and reveals all content')
    motion.close();browser.close()

report={'base_url':BASE,'checks':checks,'errors':errors,'hero_widths':widths,'axe_scans':axe_scans,'external_messages_sent':False,'production_modified':False}
(ROOT/'qa'/f'{PREFIX}audit.json').write_text(json.dumps(report,indent=2))
violations=[v for s in axe_scans for v in s['violations']]
print('ACCESSIBILITY:',json.dumps([s for s in axe_scans if s['violations']],indent=2),flush=True)
assert not errors,errors
assert not violations,'See polish-audit.json'
print(f'PASS: {len(checks)} polish groups; {len(axe_scans)} accessibility scans with zero violations; no JavaScript errors.')
