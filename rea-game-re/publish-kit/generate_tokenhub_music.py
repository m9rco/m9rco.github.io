#!/usr/bin/env python3
"""Generate BGM / vocal theme songs via Tencent Cloud TokenHub MiniMax Music v3.0.

Intended to run on mac-home (reads API key from ~/.hermes/config.yaml or
TOKENHUB_API_KEY env var) or any machine with TOKENHUB_API_KEY set.
Never prints secrets. Synchronous single call per track (no blind retries on 402).

Example (on mac-home):
  python3 generate_tokenhub_music.py \
    --prompt "Quirky mischievous bouncy cartoon arcade instrumental, 124 BPM" \
    --instrumental \
    --out /tmp/my_bgm.mp3
"""

from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
import subprocess
import sys
import urllib.error
import urllib.request

DEFAULT_ENDPOINT = "https://tokenhub.tencentmaas.com/v1/wand/minimax-music/generation"
DEFAULT_MODEL = "minimax-music-v3.0"


def load_tokenhub_key() -> str:
    env_key = os.environ.get("TOKENHUB_API_KEY", "").strip()
    if env_key:
        return env_key
    cfg_path = Path("~/.hermes/config.yaml").expanduser()
    if cfg_path.is_file():
        try:
            import yaml  # type: ignore

            cfg = yaml.safe_load(cfg_path.read_text(encoding="utf-8")) or {}
            for cp in cfg.get("custom_providers") or []:
                if "tokenhub" in str(cp.get("base_url", "")) or "tencent" in str(cp.get("name", "")):
                    if cp.get("api_key"):
                        return str(cp["api_key"]).strip()
            model_blk = cfg.get("model")
            if isinstance(model_blk, dict) and "tokenhub" in str(model_blk.get("base_url", "")) and model_blk.get("api_key"):
                return str(model_blk["api_key"]).strip()
        except Exception:
            pass
    raise SystemExit("ERROR: Set TOKENHUB_API_KEY or configure tokenhub.tencentmaas.com in ~/.hermes/config.yaml")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--prompt", required=True, help="Style, tempo, instruments, mood (0-2000 chars)")
    ap.add_argument("--lyrics", default="", help="Inline lyrics (use \\n or --lyrics-file)")
    ap.add_argument("--lyrics-file", type=Path, default=None, help="UTF-8 lyrics file")
    ap.add_argument("--instrumental", action="store_true", help="Generate pure instrumental track (no vocals)")
    ap.add_argument("--lyrics-optimizer", action="store_true", help="Auto-write lyrics from prompt")
    ap.add_argument("--model", default=DEFAULT_MODEL, choices=("minimax-music-v3.0", "minimax-music-v2.6"))
    ap.add_argument("--sample-rate", type=int, default=44100)
    ap.add_argument("--bitrate", type=int, default=128000)
    ap.add_argument("--out", type=Path, required=True, help="Output .mp3 path")
    ap.add_argument("--timeout", type=int, default=240)
    args = ap.parse_args()

    lyrics = args.lyrics
    if args.lyrics_file is not None:
        lyrics = args.lyrics_file.read_text(encoding="utf-8-sig")

    if not args.instrumental and not args.lyrics_optimizer and not lyrics.strip():
        ap.error("Vocal mode requires --lyrics / --lyrics-file or --lyrics-optimizer (or pass --instrumental)")

    key = load_tokenhub_key()
    payload: dict = {
        "model": args.model,
        "prompt": args.prompt,
        "is_instrumental": bool(args.instrumental),
        "audio_setting": {
            "sample_rate": args.sample_rate,
            "bitrate": args.bitrate,
            "format": "mp3",
        },
    }
    if lyrics.strip():
        payload["lyrics"] = lyrics
    if args.lyrics_optimizer:
        payload["lyrics_optimizer"] = True

    req = urllib.request.Request(
        DEFAULT_ENDPOINT,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=args.timeout) as resp:
            data = json.loads(resp.read().decode("utf-8", errors="replace"))
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace").replace(key, "[REDACTED]")
        print(f"HTTP {exc.code}: {body[:1000]}", file=sys.stderr)
        return 1

    args.out.parent.mkdir(parents=True, exist_ok=True)
    audio_val = (data.get("data") or {}).get("audio", "")
    if isinstance(audio_val, str) and audio_val.startswith("http"):
        subprocess.run(["curl", "-s", "-L", "-o", str(args.out), audio_val], check=True, timeout=120)
    elif isinstance(audio_val, str) and audio_val:
        args.out.write_bytes(bytes.fromhex(audio_val))
    else:
        print("FAIL: empty audio field in response", file=sys.stderr)
        return 1

    meta = {k: v for k, v in data.items() if k != "data"}
    meta_path = args.out.with_suffix(".json")
    meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"OK {args.out} ({args.out.stat().st_size} bytes) | meta={meta_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
