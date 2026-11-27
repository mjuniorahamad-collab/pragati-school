from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import json, re, os
ROOT=Path(__file__).resolve().parents[1]
QA_IMAGES=Path(os.environ.get('QA_SCREENSHOT_DIR', str(ROOT/'qa')))
QA_IMAGES.mkdir(parents=True, exist_ok=True)
BASE=os.environ.get('SITE_BASE_URL','http://127.0.0.1:5174').rstrip('/')
QA_PREFIX=os.environ.get('QA_PREFIX','')
checks=[]
errors=[]
def passed(name):
 checks.append(name); print('PASS:',name)
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':1440,'height':1000},reduced_motion='reduce',accept_downloads=True,permissions=['clipboard-read','clipboard-write'])
 page=ctx.new_page();page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(BASE,wait_until='networkidle')
 page.locator('.desktop-nav').get_by_role('link',name='Our school',exact=True).click()
 expect(page).to_have_url(BASE+'/our-school')
 expect(page.locator('.desktop-nav a.active')).to_have_text('Our school')
 expect(page.locator('h1')).to_have_count(1)
 passed('Desktop navigation and active page state')
 page.goto(BASE+'/learning',wait_until='networkidle')
 page.locator('.learning-jumpbar a').nth(3).click()
 expect(page).to_have_url(BASE+'/learning#sports')
 page.wait_for_function("document.getElementById('sports').getBoundingClientRect().top < 160")
 assert page.locator('#sports').bounding_box()['y']>=80
 passed('Learning section links and sticky-header scroll offset')
 page.goto(BASE+'/gallery',wait_until='networkidle')
 expect(page.locator('.gallery-card')).to_have_count(18)
 for name,count in [('Learning',6),('Creativity',4),('Sports & games',4),('Celebrations',2),('Our campus',2),('All moments',18)]:
  page.get_by_role('button',name=name,exact=True).click()
  expect(page.locator('.gallery-card')).to_have_count(count)
 passed('All six gallery filters and correct photo counts')
 page.get_by_role('button',name='Creativity',exact=True).click()
 page.get_by_role('textbox',name='Search school photographs').fill('diya')
 expect(page.locator('.gallery-card')).to_have_count(2)
 page.get_by_role('textbox',name='Search school photographs').fill('zzzz-no-match')
 expect(page.locator('.gallery-card')).to_have_count(0)
 expect(page.get_by_role('button',name='Show all moments')).to_be_visible()
 page.get_by_role('button',name='Show all moments').click()
 expect(page.locator('.gallery-card')).to_have_count(18)
 passed('Combined gallery search, no-result state, and reset')
 page.locator('.gallery-card').first.click()
 expect(page.locator('.photo-dialog')).to_be_visible()
 expect(page.locator('#photo-dialog-title')).to_have_text('Welcome to Pragati')
 assert page.evaluate('document.body.style.overflow')=='hidden'
 page.keyboard.press('ArrowRight')
 expect(page.locator('#photo-dialog-title')).to_have_text('A little focus. A new creation.')
 page.keyboard.press('ArrowLeft')
 expect(page.locator('#photo-dialog-title')).to_have_text('Welcome to Pragati')
 page.get_by_role('button',name='Previous photograph',exact=True).click()
 expect(page.locator('#photo-dialog-title')).to_have_text('Together on Independence Day')
 for _ in range(9):
  page.keyboard.press('Tab')
  assert page.evaluate("Boolean(document.activeElement.closest('.photo-dialog'))")
 page.keyboard.press('Escape')
 expect(page.locator('.photo-dialog')).not_to_be_visible()
 assert page.evaluate('document.body.style.overflow')==''
 assert page.evaluate("document.activeElement.classList.contains('gallery-card')")
 passed('Photo viewer, keyboard arrows, wraparound, focus trap, Escape, scroll unlock, focus restoration')
 page.goto(BASE+'/gallery?category=Sports+%26+games&photo=N12',wait_until='networkidle')
 expect(page.locator('.photo-dialog')).to_be_visible()
 expect(page.locator('#photo-dialog-title')).to_have_text('The joy of taking part')
 assert page.locator('.lightbox-image').get_attribute('src').endswith('n12-718.webp')
 page.get_by_role('button',name='Close photo viewer').click()
 expect(page.locator('.gallery-card')).to_have_count(4)
 passed('Shareable photo/filter deep link and small-photo source handling')
 page.goto(BASE+'/updates',wait_until='networkidle')
 expect(page.locator('.story-card')).to_have_count(4)
 page.get_by_role('button',name='Learning',exact=True).click()
 expect(page.locator('.story-card')).to_have_count(1)
 page.get_by_role('button',name='All updates',exact=True).click()
 expect(page.locator('.story-card')).to_have_count(4)
 page.get_by_role('textbox',name='Search school updates').fill('Gandhi')
 expect(page.locator('.story-card h3 a')).to_have_text(['Thoughtful little creations for Gandhi Jayanti'])
 expect(page.locator('.story-card')).to_have_count(1)
 page.locator('.story-card h3 a').click()
 expect(page.locator('h1')).to_have_text('Thoughtful little creations for Gandhi Jayanti')
 # Wait for the route's focus/scroll reset before auto-scrolling to an offscreen
 # photograph. A rendered H1 alone does not prove NavigationEffects has finished.
 expect(page.locator('#main-content')).to_be_focused()
 assert page.locator('.article-aside a').get_attribute('href')=='https://www.instagram.com/p/Dd_I2J7ic1p/'
 page.locator('.article-related-photos a').first.click()
 expect(page.locator('.photo-dialog')).to_be_visible()
 page.keyboard.press('Escape')
 passed('Update filters/search, story detail route, original source, and linked gallery')
 page.goto(BASE+'/admissions',wait_until='networkidle')
 expect(page.locator('.faq-item')).to_have_count(5)
 page.locator('.faq-item summary').first.click()
 assert page.locator('.faq-item').first.get_attribute('open') is not None
 expect(page.locator('.faq-item').first.locator('.faq-answer')).to_be_visible()
 page.locator('.faq-item summary').first.focus();page.keyboard.press('Enter')
 assert page.locator('.faq-item').first.get_attribute('open') is None
 page.locator('.checklist-item input').first.check()
 expect(page.locator('.checklist-item input:checked')).to_have_count(1)
 with page.expect_download() as download:
  page.get_by_role('button',name='Save the enquiry checklist').click()
 dl=download.value; text=Path(dl.path()).read_text()
 assert dl.suggested_filename=='Pragati-school-enquiry-checklist.txt'
 assert '+91 89095 13642' in text and '+91 63966 86320' in text and 'not an application form' in text
 page.reload(wait_until='networkidle')
 expect(page.locator('.checklist-item input:checked')).to_have_count(0)
 passed('All FAQs, keyboard disclosure, local checklist, checklist download, and reset on reload')
 page.goto(BASE+'/contact',wait_until='networkidle')
 page.get_by_role('button',name='A school visit',exact=True).click()
 expect(page.locator('.contact-guidance')).to_contain_text('Please call before travelling')
 page.get_by_role('button',name='General enquiries',exact=True).click()
 expect(page.locator('.contact-guidance')).to_contain_text('current notices')
 page.get_by_role('button',name='Copy primary number').click()
 expect(page.get_by_role('button',name='Number copied')).to_be_visible()
 assert page.evaluate('navigator.clipboard.readText()')=='+91 89095 13642'
 with page.expect_download() as download:
  page.get_by_role('link',name='Save school contact').click()
 dl=download.value; vcard=Path(dl.path()).read_text()
 assert '+918909513642' in vcard and '+916396686320' in vcard
 assert vcard.index('+918909513642')<vcard.index('+916396686320')
 assert page.get_by_role('link',name='Get directions',exact=True).first.get_attribute('href').startswith('https://www.google.com/maps/search/?api=1')
 assert page.locator('.contact-phones a').first.get_attribute('href')=='tel:+918909513642'
 assert page.locator('.contact-phones a').nth(1).get_attribute('href')=='tel:+916396686320'
 page.get_by_role('link',name='Read admission FAQs').click()
 expect(page).to_have_url(BASE+'/admissions#questions')
 page.wait_for_function("(() => { const y = document.getElementById('questions')?.getBoundingClientRect().top; return y >= 80 && y < 160; })()")
 assert page.locator('#questions').bounding_box()['y']>=80
 passed('Contact topics, clipboard, valid contact-card download, phone order, Maps link, and FAQ deep link')
 # Test routes and local fragment targets without calling third-party services.
 local_links=set();broken_fragments=[]
 for route in ['/', '/our-school','/learning','/admissions','/gallery','/updates','/contact','/privacy']:
  page.goto(BASE+route,wait_until='networkidle')
  assert 'Pragati Public School' not in page.inner_text('body')
  for href in page.locator('a[href]').evaluate_all("els=>els.map(e=>e.getAttribute('href'))"):
   if href.startswith('/') and not href.startswith('//'): local_links.add(href)
   if href.startswith('#') and not page.locator('[id="'+href[1:]+'"]').count(): broken_fragments.append((route,href))
 assert not broken_fragments, broken_fragments
 for link in sorted(local_links):
  if link.endswith('.vcf'): continue
  response=page.goto(BASE+link,wait_until='networkidle')
  # Same-document hash changes legitimately make no new HTTP request.
  assert response is None or response.status==200,link
  assert not page.locator('.not-found').count(),link
 passed(f'All {len(local_links)} unique local link destinations and all same-page anchors')
 for width in [320,360,390,480,768,900,1024,1280,1440,1920]:
  page.set_viewport_size({'width':width,'height':900})
  for route in ['/','/our-school','/learning','/admissions','/gallery','/updates','/contact']:
   page.goto(BASE+route,wait_until='networkidle')
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(width,route,page.evaluate('document.documentElement.scrollWidth'))
 passed('No horizontal overflow across 70 route/viewport combinations (320–1920 px)')
 ctx.close()
 mobile=b.new_context(viewport={'width':390,'height':844},reduced_motion='reduce',is_mobile=True,has_touch=True)
 page=mobile.new_page();page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(BASE,wait_until='networkidle')
 page.get_by_role('button',name='Open navigation').click()
 expect(page.locator('#mobile-navigation')).to_be_visible()
 assert page.evaluate('document.body.style.overflow')=='hidden'
 for _ in range(15):
  page.keyboard.press('Tab');assert page.evaluate("Boolean(document.activeElement.closest('#mobile-navigation'))")
 page.keyboard.press('Escape')
 expect(page.locator('#mobile-navigation')).not_to_be_visible()
 expect(page.get_by_role('button',name='Open navigation')).to_be_focused()
 page.get_by_role('button',name='Open navigation').click()
 page.locator('#mobile-navigation a[href="/gallery"]').click()
 expect(page).to_have_url(BASE+'/gallery')
 expect(page.locator('#mobile-navigation')).not_to_be_visible()
 assert page.evaluate('document.body.style.overflow')==''
 passed('Mobile navigation, focus trap, Escape, focus restoration, route selection, and scroll unlock')
 page.locator('.gallery-card').first.click()
 expect(page.locator('.photo-dialog')).to_be_visible()
 stage=page.locator('.lightbox-stage')
 stage.evaluate("""el => {
  const start = new Touch({identifier:1,target:el,clientX:280,clientY:200});
  el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[start],targetTouches:[start],changedTouches:[start]}));
  const end = new Touch({identifier:1,target:el,clientX:80,clientY:200});
  el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],targetTouches:[],changedTouches:[end]}));
 }""")
 expect(page.locator('#photo-dialog-title')).to_have_text('A little focus. A new creation.')
 page.screenshot(path=str(QA_IMAGES/f'{QA_PREFIX}gallery-mobile-lightbox.png'))
 page.get_by_role('button',name='Close photo viewer').click()
 expect(page.locator('.photo-dialog')).not_to_be_visible()
 passed('Mobile photo viewer, swipe navigation, and close control')
 page.goto(BASE+'/does-not-exist',wait_until='networkidle')
 expect(page.locator('.not-found')).to_be_visible()
 page.get_by_role('link',name='Back to our school').click()
 expect(page).to_have_url(BASE+'/')
 passed('404 fallback and return-home action')
 b.close()
assert not errors,errors
passed('No JavaScript page errors during functional tests')
(ROOT/'qa'/f'{QA_PREFIX}functional-audit.json').write_text(json.dumps({'base_url':BASE,'checks':checks,'page_errors':errors},indent=2))
print(f'\n{len(checks)} functional test groups passed.')
