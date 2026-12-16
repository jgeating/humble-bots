"""Middle half (25th to 75th percentile of the midpoints) of the estimated prices MachineToolIndex lists per machine type.
Prints JSON {kind: {n, low, mid, high, src}}: the type ranges in prices.json. Run by hand when the ranges should be refreshed."""
import re,html,subprocess,json,time
from concurrent.futures import ThreadPoolExecutor
K={'vmc':'vertical-machining-centers','mill_5ax':'5-axis-machining-centers','hmc':'horizontal-machining-centers','large_mill':'cnc-boring-machines','router':'cnc-routers','lathe':'cnc-lathes','mill_turn':'mill-turn-machines','swiss':'swiss-type-lathes','edm_wire':'wire-edm','edm_sinker':'sinker-edm','gear_machine':'cnc-gear-cutting','laser_cutter':'cnc-laser-cutting','punch':'cnc-punch-presses','press_brake':'cnc-press-brakes','waterjet':'cnc-waterjet'}
def get(c,pg):
    u=f'https://machinetoolindex.com/categories/{c}'+(f'?page={pg}' if pg>1 else '')
    r=subprocess.run(['curl','-sL','-m','40','-A','Mozilla/5.0 (Macintosh)',u],capture_output=True,text=True).stdout; time.sleep(.3)
    t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',re.sub(r'<(script|style).*?</\1>',' ',r,flags=re.S))))
    p=re.search(r'page \d+ of (\d+)',t); return re.findall(r'Est\. (\d+)K–(\d+)K',t),int(p[1]) if p else 1,re.search(r'([\d,]+) machines',t)
def one(kc):
    k,c=kc; L,P,T=get(c,1)
    for pg in range(2,P+1): L+=get(c,pg)[0]
    mids=sorted(((int(a)+int(b))/2,int(a),int(b)) for a,b in L); N=len(mids); q=lambda p:mids[min(N-1,int(p*(N-1)+.5))][0]
    rnd=lambda x:round(x/10)*10 if x>=100 else round(x/5)*5
    return k,dict(n=N,low=rnd(q(.25))*1000,mid=rnd(q(.5))*1000,high=rnd(q(.75))*1000,pages=P,total=T and T[1],src=f'https://machinetoolindex.com/categories/{c}')
with ThreadPoolExecutor(3) as ex: out=dict(ex.map(one,K.items()))
print(json.dumps(out, indent=1))
