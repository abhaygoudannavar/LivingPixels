# Living Pixels

**AI that brings game worlds to life.** Living Pixels is the website for our two AI game projects:

| Project | What it does | Code |
|---|---|---|
| **aiVC Engine** | Talk to any pedestrian in 1986 Vice City with your own voice. The NPC understands you, stays in character and answers out loud in its own voice. | [aiVC-engine](https://github.com/abhaygoudannavar/aiVC-engine) |
| **AI Minecraft** | Three autonomous AI players (Aria, Bex and Cody, each on a different model) mine, craft, build and take your orders, next to a village of AI villagers with daily jobs. Runs on Minetest. | [AI-Minecraft](https://github.com/abhaygoudannavar/AI-Minecraft) |

Made by Abhay Goudannavar and Suhaan Raqeeb Khavas.

## Run the website locally

```bash
git clone https://github.com/abhaygoudannavar/LivingPixels.git
cd LivingPixels
./serve.sh        # then open http://localhost:8080
```

Plain HTML, CSS and JavaScript. No build step and no dependencies; `serve.sh` only needs Python 3.

## What's on the page

- Hero with both sticker logos and an endless strip of pixel-art game tiles
- Two tickers of in-game moments scrolling in opposite directions
- A "select game" index with drifting pixel dividers and sticker pop-ups on hover
- A pinned, sideways-scrolling gallery of both games, each with a looping demo video (no sound)
- How it works, highlight numbers, and a step-by-step "play it yourself" setup for both games
- Stop-motion pixel stickers and a scrolling "built with" strip

Visitors who prefer reduced motion get a still version: no marquees, still stickers, and videos with controls instead of autoplay.

## Editing

Everything you'd normally change is at the top of `script.js`:

- `REPOS`: GitHub links for both projects.
- `VIDEOS` / `POSTERS`: demo video and its still frame for each game. A video can be a file in `media/`
  or a YouTube, Vimeo or Google Drive link. Leave it `""` to show the "demo coming soon" placeholder.
- `LOGOS`: the animated sticker logos, placed in the page with `data-logo="aivc"` / `data-logo="minecraft"`.
- `SPRITES`: the pixel-art icons, drawn as text grids (original designs).

## Files

```
index.html          page content
style.css           layout, theme and animations
script.js           links, videos, sprites, marquees, pinned gallery
serve.sh            local preview server
media/
  demo-aivc.mp4           aiVC demo (720p, no audio track)
  demo-aiminecraft.mp4    AI Minecraft demo (720p, no audio track)
  demo-*.jpg              video poster frames
  sticker-*.webp / .png   animated sticker logos / still versions
```

To replace a demo video, re-encode it without sound and with fast start so it streams quickly:

```bash
ffmpeg -i input.mp4 -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart media/demo-aivc.mp4
```

## Game files

aiVC Engine needs your own legitimate copy of GTA Vice City (PC) for the game assets. The engine repository
contains only the engine source code and the AI backend, and this website does not host or link to any game files.
AI Minecraft runs on Minetest, which is free and open source.

## Disclaimer

aiVC Engine is a fan research project built on reVC, a community re-implementation of the Vice City engine. It is not
affiliated with or endorsed by Rockstar Games or Take-Two Interactive. AI Minecraft is a fan project running on Minetest
and is not affiliated with Mojang or Microsoft. The AI players are inspired by Voyager (Wang et al., 2023).
