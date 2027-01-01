#!/usr/bin/env python3
"""Purpose: build README media that renders on GitHub mobile and desktop.
Screenshot PNGs are wrapped as lightweight SVG (embedded resized JPEG) because
binary PNG pushes are unreliable; demo.svg is a SMIL tour of every screen.
Run after scripts/capture-screenshots.mjs. Requires Pillow.
"""
import base64, io, pathlib
from PIL import Image, ImageDraw, ImageFont
ROOT=pathlib.Path.home()/'workspace/verbalyx'
SHOTS=ROOT/'docs/screenshots'; DEMO=ROOT/'docs/demo'
VIEWS=['onboarding','home','path','lesson','review','conversation','grammar','grammar-detail','dictionary','culture','leagues','placement','profile','achievements','mistakes','phrasebook','script','settings','account','pricing','notifications']
LABELS={'onboarding':'Onboarding','home':'Home','path':'Course Path','lesson':'Lesson','review':'Memory Review','conversation':'Conversation','grammar':'Grammar Library','grammar-detail':'Grammar Lesson','dictionary':'Dictionary','culture':'Culture','leagues':'Leagues and Duels','placement':'Placement','profile':'Profile and Analytics','achievements':'Achievements','mistakes':'Mistake Notebook','phrasebook':'Phrasebook','script':'Script Trainer','settings':'Settings','account':'Account','pricing':'Pricing','notifications':'Notifications and Icon Moods'}

def jpeg_b64(path, width, quality=72):
    im=Image.open(path).convert('RGB')
    if im.width>width: im=im.resize((width,round(im.height*width/im.width)),Image.LANCZOS)
    buf=io.BytesIO(); im.save(buf,'JPEG',quality=quality,optimize=True)
    return base64.b64encode(buf.getvalue()).decode(), im.width, im.height

# Screenshot SVG wrappers (text-pushable, render on GitHub mobile/desktop)
for v in VIEWS:
    for form,width in [('desktop',1100),('phone',560)]:
        src=SHOTS/f'{v}-{form}.png'
        if not src.exists(): print('missing',src); continue
        b64,w,h=jpeg_b64(src,width,74 if form=='phone' else 70)
        svg=(f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" '
             f'aria-label="Verbalyx {LABELS[v]} {form} screenshot">'
             f'<rect width="{w}" height="{h}" fill="#06231c"/>'
             f'<image width="{w}" height="{h}" href="data:image/jpeg;base64,{b64}"/></svg>')
        out=SHOTS/f'{v}-{form}.svg'; out.write_text(svg)
        print(out.name, len(svg)//1024,'KB')

# Animated demo SVG: every screen, phone frame, SMIL timeline, lightweight
frames=[]
for v in VIEWS:
    b64,w,h=jpeg_b64(SHOTS/f'{v}-phone.png',420,68)
    frames.append((v,b64,w,h))
dur_each=2.2; total=dur_each*len(frames)
W,H=900,900; phone_w=330; phone_h=round(phone_w*844/390); px=(W-phone_w)//2; py=54
parts=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Verbalyx demo tour of every screen">',
 '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d3d30"/><stop offset="1" stop-color="#041a14"/></linearGradient>',
 '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2ae"/><stop offset="1" stop-color="#b8934f"/></linearGradient>',
 f'<clipPath id="screen"><rect x="{px+10}" y="{py+10}" width="{phone_w-20}" height="{phone_h-20}" rx="34"/></clipPath></defs>',
 f'<rect width="{W}" height="{H}" fill="url(#bg)"/>',
 f'<text x="{W//2}" y="38" text-anchor="middle" font-family="Georgia,serif" font-size="30" fill="#f4ecd6">Verbalyx — every screen</text>']
for i,(v,b64,w,h) in enumerate(frames):
    begin=i*dur_each
    # opacity keyframes across full timeline
    kt=[0, begin/total, min(1,(begin+0.25)/total), min(1,(begin+dur_each-0.25)/total), min(1,(begin+dur_each)/total), 1]
    vals=['0','0','1','1','0','0'] if i>0 else ['1','1','1','1','0','0']
    if i==len(frames)-1: vals=['0','0','1','1','1','1']
    parts.append(
      f'<g opacity="{"1" if i==0 else "0"}">'
      f'<animate attributeName="opacity" values="{";".join(vals)}" keyTimes="{";".join(f"{k:.4f}" for k in kt)}" dur="{total:.1f}s" repeatCount="indefinite"/>'
      f'<rect x="{px}" y="{py}" width="{phone_w}" height="{phone_h}" rx="44" fill="#041a14" stroke="url(#gold)" stroke-width="3"/>'
      f'<image x="{px+10}" y="{py+10}" width="{phone_w-20}" height="{phone_h-20}" preserveAspectRatio="xMidYMid slice" clip-path="url(#screen)" href="data:image/jpeg;base64,{b64}"/>'
      f'<rect x="{W//2-70}" y="{py+14}" width="140" height="22" rx="11" fill="#041a14"/>'
      f'<text x="{W//2}" y="{py+phone_h+42}" text-anchor="middle" font-family="Georgia,serif" font-size="27" fill="#e6c887">{LABELS[v]}</text>'
      f'<text x="{W//2}" y="{py+phone_h+70}" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#a9bda9">Screen {i+1} of {len(frames)} · Czerny Systems · czernysystems.com</text></g>')
parts.append('</svg>')
svg=''.join(parts)
(DEMO/'demo.svg').write_text(svg)
print('demo.svg',len(svg)//1024,'KB total dur',total)
