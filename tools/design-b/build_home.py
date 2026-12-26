"""Build the actual Next.js B homepage from the mock: apply Work's anchor/copy patch in memory, then convert."""
import json,subprocess,sys,os
H='/home/user/hp2027/home-b.html';T='/home/user/hp2027/.home-b.actual.html'
s=open(H,encoding='utf-8').read()
for e in json.load(open(os.path.join(os.path.dirname(__file__),'home_anchor_patch.json')))['edits']:
    n=s.count(e['from'])
    if n!=e['expectedCount']: print('skip',e['from'][:60],n);continue
    s=s.replace(e['from'],e['to'])
EXTRA=[('<div><h3>GoVietStay Stories</h3><p class="mut">Photos and notes from our guests.</p></div></a>\n    </div>','<div><h3>GoVietStay Stories</h3><p class="mut">Photos and notes from our guests.</p></div></a>\n    </div>\n    <p style="margin-top:14px"><a class="go" href="https://wa.me/84937762607?text=Hello%20GoVietStay%2C%20I%20would%20like%20to%20discover%20hidden%20gems%20and%20local%20food%20in%20Da%20Nang." target="_blank" rel="noopener noreferrer">Ask local support about hidden gems and food →</a></p>'),
 ('<a href="svc/esim.html" data-live="/esim">SIM and eSIM</a></p></div>\n  </div>\n</section>','<a href="svc/esim.html" data-live="/esim">SIM and eSIM</a></p></div>\n  </div>\n<!--slot:services-->\n</section>'),
 ('Lady Buddha ocean views.</p><p class="tm">08:00 – 14:00 / 14:00 – 18:30 · Joined tour</p></div><div class="tp"><b>850,000 VND</b><span>≈ 33 USD · per adult</span>','Lady Buddha ocean views.</p><p class="tm">08:00 – 14:00 / 14:00 – 18:30 · Joined tour</p></div><div class="tp"><b>850,000 VND</b><span>≈ 33 USD · per adult, morning (afternoon 800,000)</span>'),
 ('<b>900,000 VND</b><span>≈ 35 USD · per adult</span>','<b>900,000 VND</b><span>≈ 35 USD · per adult, morning (afternoon 1,000,000)</span>'),
 ('<b>2,650,000 VND</b><span>≈ 102 USD · per guest</span>','<b>2,650,000 VND</b><span>≈ 102 USD · per guest, tandem rider (single 3,500,000)</span>'),
 ('<ul class="tk"><li>Ba Na Hills and Golden Bridge</li><li>Hoi An Memories Show</li><li>VinWonders Nam Hoi An</li><li>Han River cruise</li><li>3D Art Museum</li><li>Nui Than Tai hot springs</li></ul>','<!--slot:tickets-->'),
 ('<div class="q2"><div><p>“They gave us their time wholeheartedly, like family.”</p><p class="qby">Google review, translated from Russian</p></div><div><p>“Great service and very helpful support. Highly recommended!”</p><p class="qby">Ryan · Google review</p></div></div>',''),
 ('<figcaption>Dinner with friends</figcaption></figure>\n  </div>\n</section>','<figcaption>Dinner with friends</figcaption></figure>\n  </div>\n<!--slot:gallery--><!--slot:reviews-->\n</section>'),
 ('<a class="cta ink" href="#contact">📖 Start my journey','<a class="cta ink" href="#my-journey">📖 Start my journey'),
 ('<span class="num" aria-hidden="true">6</span></div></dl>\n  <details class="all"','<span class="num" aria-hidden="true">6</span></div></dl>\n  <aside class="pace" aria-label="Traveling with older parents or on a short break"><p><b>Planning for older parents, or a short, unhurried break?</b> Tell us your dates, how far everyone walks comfortably and how many of you are traveling. We confirm availability and the full price in VND, with USD for reference, before anything is due. The 30% deposit comes only after you approve the plan.</p><p class="pace-links"><a href="/travel/da-nang-family-travel#with-parents">Central Vietnam with parents</a> · <a href="/travel/phu-quoc-with-family#with-parents">Phu Quoc with parents</a> · <a href="https://hotram.govietstay.com/">A quiet Ho Tram break</a> · <a href="/visa">Visa check before you fly</a></p></aside>\n  <details class="all"')]
EXTRA+=[('<div class="board"><h3 style="font-size:22px">Latest from our travel board</h3><ul><li>Ba Na Hills 2026 ticket price</li><li>Da Nang transport prices</li><li>Ba Na Hills promotion</li><li>Private car service update</li></ul><p class="src">The same updates we post on Google Maps.</p></div>','<div class="board"><h3 style="font-size:22px">Latest from our travel board</h3><div class="bgrid"><a class="bt" href="/tours/ba-na-hills" data-live="/tours/ba-na-hills"><span class="bk">Start planning</span><b>Ba Na Hills day tour</b><small>1,550,000 VND per adult, joined tour</small></a><a class="bt" href="#tickets"><span class="bk">Tickets</span><b>Ba Na Hills 2026 ticket prices</b><small>Cable car 1,000,000 VND per adult</small></a><a class="bt" href="#cars"><span class="bk">Transport</span><b>Da Nang private car prices</b><small>Per vehicle, 22 routes, 4 to 29 seats</small></a><a class="bt" href="travel/da-nang-airport-transfer.html" data-live="/travel/da-nang-airport-transfer"><span class="bk">Transport</span><b>Da Nang airport transfer</b><small>150,000 VND per 4-seat car, one way</small></a></div><p class="src">Prices in VND. GoVietStay confirms the latest rate before you pay.</p></div>'),('Everything else for your trip</h2>\n  <nav class="ess"','Everything else for your trip</h2>\n  <p class="perks"><span>🗺️ Free trip planning</span><span>💬 Local support before, during and after your trip</span><span>🎁 Free Travel Kit</span><span>📶 Free eSIM <small>conditions apply</small></span></p>\n  <nav class="ess"')]  # #16 8070270599: Travel Board as linked tiles; four free benefits row
for a,b in EXTRA:
    assert s.count(a)==1,a
    s=s.replace(a,b)
# 25/12 Thang: car table per vehicle from the 2026 rate sheet; no 'from 350,000' line.
C=json.load(open(os.path.join(os.path.dirname(__file__),'home_cars_2026.json')))
assert s.count(C['old'])==1,'cars'
s=s.replace(C['old'],C['new'])
open(T,'w',encoding='utf-8').write(s)
subprocess.run([sys.executable,os.path.join(os.path.dirname(__file__),'mock2jsx.py'),T,'/home/claude/govietstay-main-website/components/b/home','BHome','gvsb'],check=True)
os.remove(T)
