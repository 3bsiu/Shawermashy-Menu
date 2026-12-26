# يولّد بيانات محركات البحث من menu-data.js. شغّله بعد أي تعديل على المنيو: python3 tools/build-seo.py
import json,re,html,datetime,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
URL='https://shawermashyjo.store/'
data=(root/'assets/js/menu-data.js').read_text(encoding='utf-8')
menu=json.loads(data.split('window.SHAWERMASHY_MENU = ')[1].strip().rstrip(';'))
e=html.escape
TITLE='شاورماشي Shawermashy | شاورما في الزرقاء – المنيو والأسعار'
DESC='مطعم شاورماشي في الزرقاء، ضاحية أميرة هيا: وجبات شاورما، مكسيكي وجبنة، سندويشات، زنجر وبوكس الشلة. شوف الأسعار واطلب عبر واتساب، يوميًا 11:30 – 1:00 بالليل.'
ld={"@context":"https://schema.org","@type":"Restaurant","@id":URL+"#restaurant","name":"شاورماشي","alternateName":["Shawermashy","شاورما شي"],"url":URL,
"logo":URL+"assets/images/brand/logo.png","image":URL+"assets/images/brand/logo.png","telephone":"+962790059181","priceRange":"0.20 - 10.50 JOD","servesCuisine":["شاورما","وجبات سريعة"],
"address":{"@type":"PostalAddress","streetAddress":"ضاحية أميرة هيا، مقابل حلويات المأمونية","addressLocality":"الزرقاء","addressCountry":"JO"},
"hasMap":"https://maps.app.goo.gl/gunpUbiJricqM5PUA","openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"11:30","closes":"01:00"},
"sameAs":["https://www.facebook.com/shawermashyjo","https://www.instagram.com/shawermashyjo"],
"hasMenu":{"@type":"Menu","hasMenuSection":[{"@type":"MenuSection","name":s["title"],"hasMenuItem":[{"@type":"MenuItem","name":p["name"],**({"description":p["description"]} if p["description"] else {}),"offers":{"@type":"Offer","price":f'{p["price"]:.2f}',"priceCurrency":"JOD"}} for p in s["products"]]} for s in menu]}}
head=f'''<!-- SEO:head -->
<meta name="description" content="{e(DESC)}">
<link rel="canonical" href="{URL}">
<meta property="og:title" content="{e(TITLE)}"><meta property="og:description" content="{e(DESC)}"><meta property="og:type" content="restaurant"><meta property="og:url" content="{URL}"><meta property="og:locale" content="ar_JO"><meta property="og:image" content="{URL}assets/images/brand/logo.png">
<title>{e(TITLE)}</title>
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False).replace("<",chr(92)+"u003c")}</script>
<!-- /SEO:head -->'''
# نسخة نصية من المنيو داخل الصفحة، تستبدلها app.js بالبطاقات
grid='<!-- SEO:menu -->'+''.join(f'<div><h3>{e(s["title"])}</h3><ul>'+''.join(f'<li>{e(p["name"])} – {p["price"]:.2f} د.أ</li>' for p in s["products"])+'</ul></div>' for s in menu)+'<!-- /SEO:menu -->'
f=root/'index.html';h=f.read_text(encoding='utf-8')
if '<!-- SEO:head -->' in h:
    h=re.sub(r'<!-- SEO:head -->.*?<!-- /SEO:head -->',lambda m:head,h,flags=re.S)
    h=re.sub(r'<!-- SEO:menu -->.*?<!-- /SEO:menu -->',lambda m:grid,h,flags=re.S)
else:
    h=re.sub(r'<meta name="description"[^>]*>','',h)
    h=re.sub(r'<meta property="og:[^>]*>','',h)
    h=re.sub(r'<title>.*?</title>','',h).replace('</head>',head+'\n</head>')
    h=h.replace('<div class="product-grid" id="productGrid"></div>',f'<div class="product-grid" id="productGrid">{grid}</div>')
f.write_text(h,encoding='utf-8')
(root/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {URL}sitemap.xml\n')
(root/'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>{URL}</loc><lastmod>{datetime.date.today()}</lastmod></url></urlset>\n')
