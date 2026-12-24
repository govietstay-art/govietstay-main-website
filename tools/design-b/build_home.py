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
 ('<a class="cta ink" href="#contact">📖 Start my journey','<a class="cta ink" href="#my-journey">📖 Start my journey')]
for a,b in EXTRA:
    assert s.count(a)==1,a
    s=s.replace(a,b)
open(T,'w',encoding='utf-8').write(s)
subprocess.run([sys.executable,os.path.join(os.path.dirname(__file__),'mock2jsx.py'),T,'/home/claude/govietstay-main-website/components/b/home','BHome','gvsb'],check=True)
os.remove(T)
