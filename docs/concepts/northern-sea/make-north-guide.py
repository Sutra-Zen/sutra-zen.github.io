from pathlib import Path
import json,html
root=Path('/workspace/artifacts/sutrazen-northern-sea-aligned');W,H=1800,1012
axes={'faith':.101,'mindfulness':.303,'energy':.486,'concentration':.656,'wisdom':.845}
names={'faith':'信根・信力','mindfulness':'念根・念力','energy':'勤根・勤力','concentration':'定根・定力','wisdom':'慧根・慧力'}
groups={'mindfulness':'念峰營火／念覺支','energy':'精進覺支','concentration':'喜・息・定・捨覺支','wisdom':'擇法覺支'}
y_isle={'faith':600,'mindfulness':770,'energy':540,'concentration':755,'wisdom':550}
colors={'faith':'#8e7d34','mindfulness':'#287b97','energy':'#d48335','concentration':'#3c9367','wisdom':'#8364a5'}
def text(x,y,t,size=25,weight='400'):
 return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="Noto Sans CJK TC,Noto Sans CJK SC,sans-serif" font-size="{size}" font-weight="{weight}" fill="#203740">{html.escape(t)}</text>'
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1012" viewBox="0 0 1800 1012">','<rect width="1800" height="1012" fill="#f8faf8"/>','<rect x="0" y="65" width="1800" height="300" fill="#e1edf7"/>','<rect x="0" y="365" width="1800" height="647" fill="#dff0f4"/>',text(900,38,'北境近覽：四個覺支組對四島；信島上方沒有覺支節點',29,'700')]
for key,xn in axes.items():
 x=xn*W;yi=y_isle[key];color=colors[key]
 if key in groups:
  s.append(f'<path d="M{x} 160 V{yi}" stroke="{color}" stroke-width="4" stroke-dasharray="12 10"/>')
  s+=[text(x,125,groups[key],25,'700'),f'<circle cx="{x}" cy="160" r="10" fill="{color}" stroke="#fff" stroke-width="3"/>']
 # Different colored placeholder shapes are not islands; final image should draw natural coasts.
 shapes={'faith':'M-90,-35 Q-135,15 -80,65 Q-20,90 60,50 L100,5 L55,-5 Q30,45 -20,35 Q-65,20 -25,-35 L0,-60 Z','mindfulness':'M-75,-45 Q-130,-5 -90,35 Q-45,85 30,65 Q115,40 105,0 Q85,-55 35,-42 Q-5,-20 -25,-55 Z','energy':'M-145,-28 L-80,-48 L80,-40 L145,-12 L125,32 L40,45 L-95,35 Z','concentration':'M-100,-50 Q0,-90 100,-45 L125,15 L75,65 L-30,78 L-120,30 Z','wisdom':'M-70,70 L-95,15 L-60,-65 L-15,-110 L30,-85 L75,-25 L95,35 L60,80 Z'}
 s.append(f'<path d="{shapes[key]}" transform="translate({x} {yi})" fill="#daead1" stroke="{color}" stroke-width="3"/>')
 s.append(f'<circle cx="{x}" cy="{yi}" r="10" fill="{color}" stroke="#fff" stroke-width="3"/>')
 s += [text(x,yi+100,names[key],27,'700'),text(x,yi+133,f'x = {xn:.3f}W',20)]
peaks=[('念',axes['mindfulness'],205),('精進',axes['energy'],205),('喜',axes['concentration']-.048,245),('息',axes['concentration']-.016,205),('定',axes['concentration']+.016,225),('捨',axes['concentration']+.048,195),('擇法',axes['wisdom'],205)]
for name,xn,ytop in peaks:
 x=xn*W;s.append(f'<path d="M{x-33} 310 L{x} {ytop} L{x+33} 310 Z" fill="#c9dfed" stroke="#52748a" stroke-width="2"/>');s.append(text(x,340,name,20))
s += [text(900,978,'僅作位置參照：最終五島岸形、大小、高低各異；全幅X比例沿用核可全景B。',24),'</svg>']
(root/'northern-sea-layout-guide.svg').write_text('\n'.join(s));(root/'north-shared-axes.json').write_text(json.dumps({'scope':'Northern regional layout shared with accepted B guide columns','axes':axes,'islandAnchorYInGuide':y_isle,'faithHasAwakeningGroup':False,'diagramOnly':True},ensure_ascii=False,indent=2)+'\n')
