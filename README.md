# DOOM HANDS · Gesture Interface

A browser-based hand-gesture effects demo. Hand landmarks are processed locally in your browser.

## Use
1. Open the site over HTTPS and press **Activate Camera**. Allow camera access.
2. Set tracking to **Both hands** for two-hand powers, or **One hand** to track the clearest hand.
3. Hold both palms open, then push them toward the camera to start **Fire Storm**. Make a fist to stop it; it also ends after about 4.5 seconds.
4. Use the sensitivity slider to tune gesture recognition. The optional index-finger cursor shows a glowing trail.
5. Each power card shows its gesture. Use **Snapshot** or **Record Clip** to save a capture on this device.

## Hand powers
Gauntlet Blast, Force Field, Mystic Bolts, Lightning, Metal Control, Teleport Portal, Ring of Fire, Fire Rain, Fire Storm, Shockwave, Earth Crack, Ice Blast, Energy Blade, Meteor Strike, Time Freeze, Shadow Clone, Power Up, and Wind Slash.

## Privacy and requirements
The camera feed and hand tracking stay in the browser; video is not uploaded. MediaPipe runtime and model files load from Google and jsDelivr. Camera access requires HTTPS (or localhost), a working camera, and browser permission.

## Run locally
Run `node server.mjs` from this folder and open `http://localhost:4173`. Gesture recognition depends on lighting, camera angle, and device speed.

## Publish on GitHub Pages

The included GitHub Actions workflow deploys the static site when changes are pushed to the main branch. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. After the first run, GitHub Pages will show the public site URL in that settings page and in the workflow run.

