# SortWise — demo video plan (2–3 minutes, target 2:30)

The video is assembled from **real screen recordings** of the app working, not
AI-generated video (`media.generate_video` is unavailable on this account).
Record at 1920×1080, browser zoom 125% so the verdict cards are readable.
Show the app working in the first 15 seconds — judges are not required to
watch the whole video.

## Before recording

```bash
cd ~/workspace/arbiter-hacks-2026
npm test        # 31/31 must pass
npm start       # http://localhost:3000
```

Open `http://localhost:3000/?demo=1` in a fresh browser profile (empty
localStorage, so the log starts at 0). Do one rehearsal run so the clicks land
cleanly. The scripted demo is also the one-click **▶ Run demo** button — the
recording can be a single take of that button plus the narration below.

## Shot list (target 2:30 total)

| Time | Shot | Narration (say this) |
|---|---|---|
| 0:00–0:15 | Title card over the empty app: "SortWise — ask it before you bin it" | "Most household waste is sorted wrong. Batteries start fires in garbage trucks, greasy pizza boxes ruin paper recycling. SortWise is a small agent you ask before you bin it." |
| 0:15–0:45 | Click **▶ Run demo**. Type `banana peel` — verdict card: Organic / Compost, tip, reasoning trace | "Banana peel — compost. Every answer shows its reasoning, so you can check it, and a tip so the next one never exists." |
| 0:45–1:15 | Type `bottle` — the agent asks "What was in the bottle?" — tap "Water / juice / soda" — verdict: Recyclable, 100% confidence | "Ask it something vague and it asks back instead of guessing. A bottle could be recycling or hazardous — the agent knows the difference matters." |
| 1:15–1:45 | Type `baterai` — verdict: Hazardous (B3), red card, fire caution, "never the regular bin" | "Baterai — hazardous. Never the regular bin. The warning is the point: this is the mistake that causes fires." |
| 1:45–2:10 | Each verdict was logged. Type `my week` — right panel: Grade A, 100% diversion, 3 items, per-bin bars, weekly log | "Everything you sort is logged, and the week gets a score — how much you kept out of landfill. That is the whole game: sort right, watch the number climb." |
| 2:10–2:30 | Closing card: theme track, stack, repo link | "SortWise — Arbiter Hacks V1, theme track. Seventy-two items, two languages, zero API keys, thirty-one tests. Ask it before you bin it." |

## Extra shots (only if a shot above fails — do not extend past 3:00)

- Typo test: type `bateray` — still finds battery, confidence below 100%.
- Unknown test: type `quantum flux capacitor` — honest "I don't know", safe bin.
- Expand "Why this answer?" on any card to show the reasoning trace.

## Assembly (FFmpeg, local)

```bash
# Concatenate the clips in order (re-encode once at the end)
ffmpeg -f concat -safe 0 -i clips.txt -c:v libx264 -crf 20 -pix_fmt yuv420p \
  -c:a aac -movflags +faststart sortwise-demo.mp4
# Check length and size (must be 2:00–3:00; aim < 100 MB for YouTube)
ffprobe -v error -show_entries format=duration,size -of default=nw=1 sortwise-demo.mp4
```

Record narration with the phone mic in a quiet room, or record the voice-over
separately and mix it in with `-i narration.wav`. If the video runs long, cut
the extra typo/unknown shots first — never cut the `bottle` clarification,
it is the most "agent" moment in the demo.
