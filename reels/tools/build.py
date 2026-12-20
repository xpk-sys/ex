#!/usr/bin/env python3
"""build.py <slug> — assembles reels/<slug>/index.html from shared parts + the reel's
script.json, build/{tmd.json,vo.b64}, scenes.js, schedule.js"""
import json,sys,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));slug=sys.argv[1];D=f'{ROOT}/{slug}';Sh=ROOT+'/shared/'
r=lambda p:open(p).read()
S=json.load(open(D+'/script.json'));NSC=len(S['scenes'])-1
wipes=S.get('wipes')
html=f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{S['title']}</title>
<style>
{r(Sh+'fonts.css')}
{r(Sh+'style.css')}
</style></head>{r(Sh+'body.html')}<script>
"use strict";
const VO="{r(D+'/build/vo.b64').strip()}";
const NSC={NSC};
{('const WIPE_COLORS='+json.dumps(wipes)+';') if wipes else ''}
{r(Sh+'core1.js')}
const TMD={r(D+'/build/tmd.json')};
{r(Sh+'core2.js')}
{r(D+'/scenes.js')}
function drawFrame(c,t){{const i=sceneAt(t);CUR=i;const u=t-S0[i];c.save();SC[i](c,u);c.restore();wipes(c,t)}}
{r(Sh+'audio.js')}
{r(D+'/schedule.js')}
{r(Sh+'player.js')}
{r(Sh+'mp4muxer.min.js')}
{r(Sh+'export.js')}
</script></body></html>'''
open(D+'/index.html','w').write(html);print('built',D+'/index.html',len(html)//1024,'KB')
