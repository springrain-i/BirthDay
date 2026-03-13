#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import argparse
import shutil
import subprocess
from pathlib import Path


def extract_mp3(input_mp4: Path, output_mp3: Path, bitrate: str = "192k") -> None:
    if not input_mp4.exists():
        raise FileNotFoundError(f"输入文件不存在: {input_mp4}")

    if shutil.which("ffmpeg") is None:
        raise EnvironmentError("未找到 ffmpeg，请先安装并加入 PATH。")

    output_mp3.parent.mkdir(parents=True, exist_ok=True)

    cmd = [
        "ffmpeg",
        "-y",                  # 覆盖输出文件
        "-i", str(input_mp4),  # 输入 MP4
        "-vn",                 # 不要视频
        "-acodec", "libmp3lame",
        "-ab", bitrate,        # 比特率
        str(output_mp3),
    ]

    result = subprocess.run(cmd, capture_output=True, text=True)
    if result.returncode != 0:
        raise RuntimeError(f"提取失败:\n{result.stderr}")

    print(f"提取成功: {output_mp3}")


def main():
    parser = argparse.ArgumentParser(description="从 MP4 提取 MP3")
    parser.add_argument("input", help="输入 MP4 文件路径")
    parser.add_argument("-o", "--output", help="输出 MP3 文件路径（可选）")
    parser.add_argument("-b", "--bitrate", default="192k", help="MP3 比特率，默认 192k")
    args = parser.parse_args()

    input_mp4 = Path(args.input)
    output_mp3 = Path(args.output) if args.output else input_mp4.with_suffix(".mp3")

    extract_mp3(input_mp4, output_mp3, args.bitrate)


if __name__ == "__main__":
    main()