# Reel brief (shared by all agents)

Make ONE vertical (1080x1920) animated explainer "reel" in the exact house style of the two references:
- /root/.claude/uploads/40b62495-2ff5-59be-aba7-5f0da4521991/95934e64-Built_before_you_asked_-_Twitter_reel_v2.html  (Twitter fan-out)
- /root/.claude/uploads/40b62495-2ff5-59be-aba7-5f0da4521991/c2cd5ce7-The_encyclopedia_anyone_can_fix_-_Wikipedia_reel.html (Wikipedia)
These are 1MB each because of base64 audio/fonts. DON'T cat them. Read the stripped copies instead:
`/tmp/claude-0/s/357462142617/scratchpad/ref/95934e64.s.html` and `.../c2cd5ce7.s.html`, plus
`reels/tools/REF_scenes_twitter.js` (scene code) and `reels/tools/REF_schedule_twitter.js` (sound-design code).
Render reference frames with `node reels/tools/shot.js <file> <outdir> t1 t2 ...` to SEE the look (warm paper bg #f2eee5, ink #17160f,
coral/periwinkle/butter/sage palette, chunky Inter Tight 800 captions with a coral Instrument Serif italic accent word, small-caps eyebrow label at top,
soft-shadowed objects drawn procedurally on canvas, color wipes between scenes). Study how scenes are timed to individual spoken words.

## Format of a reel (what you write)
Each reel is ~55-70s: a hook scene (scene 0) + 4-6 numbered scenes, each ~8-14s, about 20 short spoken sentences total.
Story shape: a counter-intuitive design decision in tech history -> the obvious approach -> why it broke -> the flip -> the catch/tradeoff -> today -> one-line lesson + title card.
Every fact must be accurate and well known; don't invent statistics. Use WebSearch/WebFetch if available to verify numbers; otherwise stick to facts you're sure of and phrase loosely ("about", "roughly").

Work ONLY inside `reels/<slug>/` (your slug is given below). Files you write:
1. `script.json` — {"title":"<Title> — a <X> reel","voice":"<kokoro voice>","speed":1.05,"wipes":[colors, one per numbered scene, e.g. ["#17160f","#667aff","#ffc747","#ff4d2b","#17160f"] — use C.* hex values],"scenes":[[sentences of scene0],[sentences of scene1],...]}
   Short punchy sentences (5-14 words), spoken-word friendly (write numbers the way they're spoken: "three hundred thousand"). Last scene's last sentence is the title line.
2. Run `python3 -I reels/tools/mkvo.py <slug>` -> synthesizes the voice-over (Kokoro, offline) and prints a timeline (sentence index i, scene, start/end secs).
   Writes `reels/<slug>/build/tmd.json` (word timings; TM[i] indexes below) + vo.b64. Re-run whenever you change script text.
3. `scenes.js` — defines `const SC=[]; SC[0]=(c,u)=>{...}; SC[1]=...` where c = canvas 2D ctx, u = seconds since the scene began. Plus any vocabulary/drawing helpers.
   Available from core (see reels/shared/core1.js, core2.js): W,H,C palette,PAL, clamp,lerp,sm,eo,eio,eob,mod,rng,hx,mixc,mixh, cap/big/ser/bigser text, rr,line,circ,bgFill,sphere,tile,ping,monitor,eyebrow,yearTxt,
   mkPath/strokePath, glow, TM/TT/lt/le/wd (word-time helpers: `lt(k,'word')` = time of word in sentence k relative to the current scene, `le(k)` = end of sentence k), capK(c,u,k,'Caption with *accent* word') captions, wipes.
   Scene 0 is the hook and starts at t=0; scene n starts 0.5s before the first sentence of scene n (S0[n]). Animate objects on the SPOKEN WORDS (use lt(k,'word')) so picture and voice lock together.
   Each scene: bgFill, eyebrow(c,u,'LABEL') (+ optional yearTxt), your animated drawing, then capK for each spoken sentence (about 1 caption per sentence, 2-4 words ideally with *accent*).
   Draw original, simple, clean procedural illustration (icons, boxes, trays, flows, counters, dots, bars, timelines) in the same flat-soft-shadow style. Make it genuinely animated and varied, NOT static text. No external images/network. If you need an offscreen buffer define `const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d')`.
   Final scene ends on a big title card like "Built before / you asked." (Inter Tight 800 + coral Instrument Serif italic) — write your own title.
4. `schedule.js` — defines `function schedule(A,base)` that places sound effects on the timeline with the synth engine `A` (see reels/shared/audio.js and the reference schedule): pops/ticks/thumps/whooshes/chimes/marimba arpeggio and pads under the voice, SFX hitting on the key spoken words and at scene wipes (B = scene start times; `B.forEach(b=>{A.whoosh(T(b-.34),...);A.thump(T(b),...)})`), final chime on the title word, and fade out `A.master.gain...` at the end. T=t=>base+t. Use TT(k,'word') for absolute word times.
5. Build: `python3 reels/tools/build.py <slug>` -> `reels/<slug>/index.html` (self-contained, fonts+audio embedded; ~1MB). Play button + scrubber included by the shared player.
6. Verify visually: `node reels/tools/shot.js reels/<slug>/index.html reels/<slug>/shots <times...>` (writes PNGs, and sweeps the whole timeline for JS errors, must print `errors: none`). LOOK at frames (Read the PNGs) at least 2 per scene incl. mid-animation; check nothing overlaps captions (captions sit at y~1500), text isn't clipped (1080 wide), objects are nicely composed in the y 280-1400 zone, wipes work, final title card lands exactly on the last word. Fix and iterate until it looks polished and professional, comparable to the references. 
7. Don't touch reels/shared, reels/tools, or other reels' folders. Don't git commit/push (the lead does that). Delete your `shots` folder when done (keep script.json, build/, scenes.js, schedule.js, index.html).
Final reply: 3-5 lines — slug, title, duration, one-line summary of the scenes, any caveat. Do NOT paste code.
