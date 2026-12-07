# Victaman video prompts (for Gemini / Veo)

How to run them: open a **new Gemini chat for each prompt** and submit them all, then come back and download.
Where a prompt says *"Start from image"*, upload that file from `public/hero/` as the first frame. This keeps the video matching the photo already on the site.

Every clip: **8 seconds, 16:9, 1080p, no music, no text on screen, no logos, no camera cuts, loopable.**
Paste this style line at the start of every prompt:

> Photorealistic documentary footage filmed in India, natural light, true-to-life muted colours, ordinary people, nothing staged or cinematic, no text or logos anywhere, no readable personal data.

Save each one to `public/clips/` with the file name shown, and I'll wire it in and make the poster frames.

---

## A. New "same clip, different layers" section (most important)

| File | Prompt |
|---|---|
| `20-exo-workshop.mp4` | Locked-off tripod camera, wide shot, fixed angle, no camera movement. A mechanic in a small two-wheeler workshop removes the rear wheel of a motorbike on a stand, loosens the axle nut with a spanner and slides the wheel out. Tools on a mat beside him, roller shutter open behind. Steady, clearly visible hand and tool movements. |
| `21-ego-workshop.mp4` | First-person POV from a head-mounted camera, wide lens, both hands visible. The same task as above: loosening a motorbike axle nut with a spanner and sliding the rear wheel out, in a small Indian two-wheeler workshop. Slight natural head movement only. |

These two are the same task from outside (exocentric) and from the person's eyes (egocentric). That's the generic "we capture any view" story.

## B. Home page modality and places clips

| File | Prompt |
|---|---|
| `22-exo-kitchen.mp4` | Locked-off camera on a shelf, wide angle. A woman rolls rotis on a wooden board and places one on a tawa on a gas stove in a home kitchen. Steady, no camera movement. |
| `23-desk-over-shoulder.mp4` | Start from image `hero/13.jpg`. Over-the-shoulder, static camera: the woman scrolls and types in a blurred spreadsheet on her laptop, sips chai once. Screen content stays unreadable. |
| `24-warehouse-pick.mp4` | First-person POV, both hands visible. Picking a small box from a warehouse rack, scanning it with a handheld barcode scanner, and placing it in a plastic tote. Scanner screen unreadable. |
| `25-speech-reading.mp4` | Start from image `hero/20.jpg`. Static camera: the elderly man reads aloud from the sheet towards the phone on the tripod, lips moving naturally, occasionally glancing up. |
| `26-teleop-arm.mp4` | Static wide shot in a small university robotics lab: a person wearing a VR headset and holding controllers moves their hands, and a tabletop robot arm mirrors them to pick up a cup and place it on a tray. Plain, unbranded equipment. |

## C. Core page hero clips (animate the existing photos)

| File | Start from image | Prompt |
|---|---|---|
| `27-about-briefing.mp4` | `hero/28.jpg` | The coordinator adjusts the head strap on the young man's head, then points at the checklist; he nods. Static camera. |
| `28-partner-fan.mp4` | `hero/29.jpg` | The man tightens a screw on the fan blade, then spins the blade slowly by hand. The phone on the shelf stays still in the foreground. |
| `29-qc-review.mp4` | `hero/30.jpg` | The reviewer clicks through thumbnails on the monitor and ticks two items on the paper checklist. Screen unreadable. |
| `30-assembly-pov.mp4` | `hero/31.jpg` | Gloved hands press the component into the housing, pick the next part from the blue tray, and repeat. Slight head movement. |
| `31-brake-pov.mp4` | `hero/32.jpg` | The mechanic's hands push the new brake pad into the caliper and wipe the disc with a cloth. |
| `32-redacted-screen.mp4` | `hero/33.jpg` | The cursor moves into an empty field and text appears as dots; the grey redaction boxes stay in place. Slow, subtle camera drift. |

---

Notes
- If Gemini adds captions or a watermark in the frame, regenerate; the site needs clean footage.
- Faces in exocentric shots are fine since they're generated, but keep them natural and unglamorous.
