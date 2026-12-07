#!/usr/bin/env python3
"""Overlay MediaPipe hand landmarks on a clip and emit pose mp4 / poster / json."""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks.python import BaseOptions, vision

ACCENT_BGR = (31, 154, 255)  # #ff9a1f
WHITE_BGR = (255, 255, 255)
JSON_MAX_BYTES = 300 * 1024
CRF_START = 26
CRF_STEP = 2
CRF_MAX = 40


def die(msg: str, code: int = 1) -> None:
    print(msg, file=sys.stderr)
    sys.exit(code)


def parse_args() -> argparse.Namespace:
    p = argparse.ArgumentParser(
        description="Draw MediaPipe hand pose overlays on a video clip."
    )
    p.add_argument(
        "--in",
        dest="input_path",
        required=True,
        help="Input video path (e.g. public/clips/02-kneading-dough-pov.mp4)",
    )
    p.add_argument(
        "--model",
        required=True,
        help="Path to hand_landmarker.task model asset",
    )
    p.add_argument(
        "--out-dir",
        default=None,
        help="Output directory (default: same as input)",
    )
    p.add_argument(
        "--max-mb",
        type=float,
        default=2.0,
        help="Max size for the pose mp4 in megabytes (default: 2)",
    )
    return p.parse_args()


def hand_connections() -> list[tuple[int, int]]:
    return [
        (c.start, c.end)
        for c in vision.HandLandmarksConnections.HAND_CONNECTIONS
    ]


def draw_hands(
    frame_bgr: np.ndarray,
    result: vision.HandLandmarkerResult,
) -> None:
    if not result.hand_landmarks:
        return

    h, w = frame_bgr.shape[:2]
    connections = hand_connections()

    for landmarks in result.hand_landmarks:
        pts = []
        for lm in landmarks:
            x = int(round(lm.x * w))
            y = int(round(lm.y * h))
            pts.append((x, y))

        for start, end in connections:
            p0, p1 = pts[start], pts[end]
            cv2.line(frame_bgr, p0, p1, WHITE_BGR, 3, lineType=cv2.LINE_AA)
            cv2.line(frame_bgr, p0, p1, ACCENT_BGR, 2, lineType=cv2.LINE_AA)

        for p in pts:
            cv2.circle(frame_bgr, p, 4, WHITE_BGR, -1, lineType=cv2.LINE_AA)
            cv2.circle(frame_bgr, p, 3, ACCENT_BGR, -1, lineType=cv2.LINE_AA)


def side_label(handedness_list, index: int) -> str:
    if not handedness_list or index >= len(handedness_list):
        return "Right"
    cats = handedness_list[index]
    if not cats:
        return "Right"
    # MediaPipe returns "Left" / "Right" from the camera's perspective.
    name = cats[0].category_name
    return "Left" if name.lower().startswith("left") else "Right"


def encode_h264(
    temp_video: Path,
    out_mp4: Path,
    max_bytes: int,
) -> int:
    """Re-encode with rising CRF until under max_bytes. Returns CRF used."""
    crf = CRF_START

    while crf <= CRF_MAX:
        cmd = [
            "ffmpeg",
            "-y",
            "-i",
            str(temp_video),
            "-c:v",
            "libx264",
            "-pix_fmt",
            "yuv420p",
            "-crf",
            str(crf),
            "-movflags",
            "+faststart",
            "-an",
            str(out_mp4),
        ]
        proc = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        if proc.returncode != 0:
            die(f"ffmpeg failed (CRF {crf}):\n{proc.stderr}")

        if out_mp4.stat().st_size <= max_bytes:
            return crf
        crf += CRF_STEP

    # Last attempt already wrote at CRF_MAX (or last tried); keep it.
    return min(crf - CRF_STEP, CRF_MAX)


def build_json_payload(
    fps: float,
    width: int,
    height: int,
    every: int,
    connections: list[list[int]],
    frame_records: list[dict],
) -> dict:
    sampled = [r for i, r in enumerate(frame_records) if i % every == 0]
    return {
        "fps": fps,
        "width": width,
        "height": height,
        "every": every,
        "connections": connections,
        "frames": sampled,
    }


def write_json_with_budget(
    out_json: Path,
    fps: float,
    width: int,
    height: int,
    connections: list[list[int]],
    frame_records: list[dict],
) -> bool:
    for every in (2, 3, 4):
        payload = build_json_payload(
            fps, width, height, every, connections, frame_records
        )
        text = json.dumps(payload, separators=(",", ":"))
        if len(text.encode("utf-8")) <= JSON_MAX_BYTES:
            out_json.write_text(text + "\n", encoding="utf-8")
            return True
    print(
        f"Note: skipped {out_json.name} — still over 300 KB even with every=4."
    )
    return False


def main() -> None:
    args = parse_args()

    if shutil.which("ffmpeg") is None:
        die("ffmpeg is not on PATH. Install ffmpeg and try again.")

    input_path = Path(args.input_path).resolve()
    model_path = Path(args.model).resolve()

    if not input_path.is_file():
        die(f"Input video not found: {input_path}")
    if not model_path.is_file():
        die(f"Model file not found: {model_path}")

    out_dir = (
        Path(args.out_dir).resolve()
        if args.out_dir
        else input_path.parent
    )
    out_dir.mkdir(parents=True, exist_ok=True)

    stem = input_path.stem
    out_mp4 = out_dir / f"{stem}-pose.mp4"
    out_jpg = out_dir / f"{stem}-pose.jpg"
    out_json = out_dir / f"{stem}-pose.json"
    max_bytes = int(args.max_mb * 1024 * 1024)

    connections = [[a, b] for a, b in hand_connections()]

    options = vision.HandLandmarkerOptions(
        base_options=BaseOptions(model_asset_path=str(model_path)),
        running_mode=vision.RunningMode.VIDEO,
        num_hands=2,
        min_hand_detection_confidence=0.4,
        min_tracking_confidence=0.4,
    )

    cap = cv2.VideoCapture(str(input_path))
    if not cap.isOpened():
        die(f"Could not open input video: {input_path}")

    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    fourcc = cv2.VideoWriter_fourcc(*"mp4v")
    temp_fd, temp_name = tempfile.mkstemp(suffix=".mp4", prefix=f"{stem}-pose-")
    os.close(temp_fd)  # VideoWriter opens the path itself
    temp_video = Path(temp_name)

    writer = cv2.VideoWriter(
        str(temp_video), fourcc, fps, (width, height)
    )
    if not writer.isOpened():
        temp_video.unlink(missing_ok=True)
        die("Failed to open temporary VideoWriter.")

    frame_records: list[dict] = []
    frames_processed = 0
    frames_with_hand = 0
    best_count = -1
    best_frame: np.ndarray | None = None

    try:
        with vision.HandLandmarker.create_from_options(options) as landmarker:
            while True:
                ok, frame_bgr = cap.read()
                if not ok:
                    break

                rgb = cv2.cvtColor(frame_bgr, cv2.COLOR_BGR2RGB)
                mp_image = mp.Image(
                    image_format=mp.ImageFormat.SRGB, data=rgb
                )
                timestamp_ms = int(round(frames_processed * 1000.0 / fps))
                result = landmarker.detect_for_video(mp_image, timestamp_ms)

                hand_count = (
                    len(result.hand_landmarks) if result.hand_landmarks else 0
                )
                landmark_total = sum(
                    len(h) for h in (result.hand_landmarks or [])
                )

                if hand_count > 0:
                    frames_with_hand += 1
                    draw_hands(frame_bgr, result)

                if landmark_total > best_count:
                    best_count = landmark_total
                    best_frame = frame_bgr.copy()

                hands_json = []
                for i, landmarks in enumerate(result.hand_landmarks or []):
                    pts = [
                        [round(lm.x, 3), round(lm.y, 3)] for lm in landmarks
                    ]
                    hands_json.append(
                        {
                            "side": side_label(result.handedness, i),
                            "pts": pts,
                        }
                    )

                frame_records.append(
                    {
                        "t": round(frames_processed / fps, 3),
                        "hands": hands_json,
                    }
                )

                writer.write(frame_bgr)
                frames_processed += 1
    finally:
        cap.release()
        writer.release()

    if frames_processed == 0:
        temp_video.unlink(missing_ok=True)
        die("Input video contained no frames.")

    crf_used = encode_h264(temp_video, out_mp4, max_bytes)
    temp_video.unlink(missing_ok=True)

    if best_frame is None:
        # No frames at all should already have exited; fall back to black.
        best_frame = np.zeros((height, width, 3), dtype=np.uint8)
    cv2.imwrite(
        str(out_jpg),
        best_frame,
        [int(cv2.IMWRITE_JPEG_QUALITY), 85],
    )

    json_written = write_json_with_budget(
        out_json, fps, width, height, connections, frame_records
    )

    detection_rate = (
        (100.0 * frames_with_hand / frames_processed)
        if frames_processed
        else 0.0
    )
    mp4_mb = out_mp4.stat().st_size / (1024 * 1024)
    jpg_kb = out_jpg.stat().st_size / 1024
    json_note = (
        f"{out_json.stat().st_size / 1024:.1f} KB"
        if json_written and out_json.exists()
        else "skipped"
    )

    print("Summary")
    print(f"  frames processed : {frames_processed}")
    print(f"  frames with hand : {frames_with_hand}")
    print(f"  detection rate   : {detection_rate:.1f}%")
    print(f"  pose mp4         : {out_mp4} ({mp4_mb:.2f} MB, CRF {crf_used})")
    print(f"  poster jpg       : {out_jpg} ({jpg_kb:.1f} KB)")
    print(f"  pose json        : {out_json} ({json_note})")


if __name__ == "__main__":
    main()
