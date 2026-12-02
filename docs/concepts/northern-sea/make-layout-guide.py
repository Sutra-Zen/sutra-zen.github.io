from pathlib import Path
import json,html,argparse,subprocess
P=argparse.ArgumentParser();P.add_argument('--axes',default='{"faith":0.1,"mindfulness":0.31,"energy":0.5,"concentration":0.64,"wisdom":0.85}');A=P.parse_args()
axes=json.loads(A.axes);root=Path('/workspace/artifacts/sutrazen-northern-sea-aligned');root.mkdir(parents=True,exist_ok=True)
W,H=1800,1350
rows=[('七覺支北境',155),('五根五力群島',460),('主大陸',840),('八正道半島',1180)]
color={'faith':'#98803b','mindfulness':'#287b97','energy':'#d48335','concentration':'#3c9367','wisdom':'#8364a5'}
labels={
 'faith':['','信島／信根・信力','淨信峽灣',''],
 'mindfulness':['念峰／營火・蓮燈','念島／念根・念力','正念沙海','正念橋'],
 'energy':['精進峰','勤島／勤根・勤力','精進平原・十善街','四支廣場'],
 'concentration':['喜・息・定・捨四峰','定島／定根・定力','禪定竹林','正定橋'],
 'wisdom':['擇法峰','慧島／慧根・慧力','智慧王都','正見・正志橋'],
}
def text(x,y,words,size=25,fill='#263c44',weight='400'):
 return f'<text x="{x}" y="{y}" text-anchor="middle" fill="{fill}" font-size="{size}" font-weight="{weight}">{html.escape(words)}</text>'
a=['<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1350" viewBox="0 0 1800 1350">', '<rect width="1800" height="1350" fill="#fbfaf4"/>','<g font-family="Noto Sans CJK TC, Noto Sans CJK SC, sans-serif">']
a += [text(900,46,'配置參照：相同X軸代表縱向教學對應',31,weight='700'),text(900,82,'信軸只有島群與峽灣；四條其他軸貫穿北境、島群、大陸與半島',22)]
for i,(title,y) in enumerate(rows):
 a.append(f'<rect x="12" y="{y-47}" width="1776" height="95" rx="12" fill="'+['#e6eef6','#e6f2e8','#f3ebd8','#eee8dc'][i]+'"/>')
 a += [text(120,y-61,title,22,weight='700')]
for key,xn in axes.items():
 x=xn*W;col=color[key];y1,y2=(460,840) if key=='faith' else (155,1180)
 a.append(f'<path d="M{x} {y1} V{y2}" stroke="{col}" stroke-width="4" stroke-dasharray="12 10" opacity=".7"/>')
 for i,label in enumerate(labels[key]):
  if not label: continue
  y=rows[i][1]
  a.append(f'<circle cx="{x}" cy="{y}" r="10" fill="{col}" stroke="#fff" stroke-width="3"/>')
  a += [text(x,y+34,label,23,weight='600')]
 a += [text(x,1260,f'x = {xn:.4f} × image width',18,fill=col)]
# Seven major snowy mountain silhouettes. Four concentration peaks share one compact teaching group.
peaks=[('念',axes['mindfulness'],101),('精進',axes['energy'],97),('喜',axes['concentration']-.047,93),('息',axes['concentration']-.016,65),('定',axes['concentration']+.016,88),('捨',axes['concentration']+.047,62),('擇法',axes['wisdom'],100)]
for name,xn,top in peaks:
 x=xn*W;top+=120
 a.append(f'<path d="M{x-35} 292 L{x} {top} L{x+35} 292 Z" fill="#d4e4f2" stroke="#6e8ba2" stroke-width="2"/>')
 a+= [text(x,316,name,20)]
a += [text(900,1315,'僅為幾何配置參照；最終圖仍保留自然岸形、錯落高度與連成一片的北境雪陸',21),'</g></svg>']
svg=root/'teaching-axes-layout-guide.svg';svg.write_text('\n'.join(a),encoding='utf-8')
(root/'target-axes.json').write_text(json.dumps({'width':W,'height':H,'axes':axes,'rows':[{'label':title,'y':y} for title,y in rows],'faithHasAwakeningGroup':False,'faithHasEightfoldTeachingBridge':False,'sevenPeakGroup':'mindfulness=念;energy=精進;concentration=喜息定捨;wisdom=擇法','notes':'New vector diagram only. No existing raster image is edited.'},ensure_ascii=False,indent=2)+'\n')
print(svg)
