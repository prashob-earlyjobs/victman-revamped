# Hand pose clip overlay

Offline CLI that runs MediaPipe Hand Landmarker (Tasks API) on a kitchen clip, draws a 21-point hand skeleton overlay, and writes a compressed pose video, poster frame, and sparse landmark JSON.

## Setup

```bash
python3 -m venv scripts/hand-pose/.venv
scripts/hand-pose/.venv/bin/pip install -r scripts/hand-pose/requirements.txt
```

Requires `ffmpeg` on your `PATH` (used to encode H.264).

## Model

Download the official `hand_landmarker.task` from the [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) docs. Do **not** commit the `.task` file (it is gitignored).

Example location:

```text
scripts/hand-pose/hand_landmarker.task
```

## Usage

```bash
scripts/hand-pose/.venv/bin/python scripts/hand-pose/make_pose_clip.py \
  --in public/clips/02-kneading-dough-pov.mp4 \
  --model scripts/hand-pose/hand_landmarker.task \
  --out-dir public/clips \
  --max-mb 2
```

Outputs (named from the input stem):

| File | Description |
|------|-------------|
| `<stem>-pose.mp4` | Overlay video, H.264, no audio, sized under `--max-mb` |
| `<stem>-pose.jpg` | Poster: frame with the most detected landmarks |
| `<stem>-pose.json` | Sparse landmark tracks (every 2nd–4th frame, capped at ~300 KB) |
