#!/usr/bin/env python3
"""Check post Markdown for the core publishing checklist (stdlib only)."""

from __future__ import annotations

import re
import sys
from pathlib import Path

FRONT_MATTER = re.compile(r"\A---\s*\n(.*?)\n---(?:\s*\n|\Z)", re.DOTALL)
MARKDOWN_IMAGE = re.compile(r"!\[([^\]]*)\]\([^\n)]*\)")
HTML_IMAGE = re.compile(r"<img\b[^>]*>", re.IGNORECASE | re.DOTALL)
ALT_ATTRIBUTE = re.compile(r"""\balt\s*=\s*(["'])(.*?)\1""", re.IGNORECASE | re.DOTALL)
CODE_FENCE = re.compile(r"```.*?```|~~~.*?~~~", re.DOTALL)


def nonempty_yaml_value(value: str) -> bool:
    value = re.sub(r"\s+#.*$", "", value).strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        value = value[1:-1].strip()
    return value.lower() not in ("", "null", "~")


def check_article(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    errors: list[str] = []
    match = FRONT_MATTER.match(text)
    if not match:
        return [f"{path}: missing YAML front matter"]

    front = match.group(1)
    title = re.search(r"^title:\s*(.*?)\s*$", front, re.MULTILINE)
    title_value = title.group(1) if title else ""
    if not nonempty_yaml_value(title_value):
        errors.append(f"{path}: add a non-empty title")

    topics = re.search(r"^topics:\s*(.*?)\s*$", front, re.MULTILINE)
    topic_value = topics.group(1).strip() if topics else ""
    has_topics = False
    if topic_value.startswith("[") and topic_value.endswith("]"):
        values = [item.strip() for item in topic_value[1:-1].split(",")]
        has_topics = any(nonempty_yaml_value(item) for item in values)
    elif topic_value:
        has_topics = nonempty_yaml_value(topic_value)
    elif topics:
        following = front[topics.end():]
        block = re.match(r"(?:\s*\n(?:[ \t]+.*)?)*", following)
        if block:
            items = re.findall(r"^[ \t]+-\s*(.*?)\s*$", block.group(0), re.MULTILINE)
            has_topics = any(nonempty_yaml_value(item) for item in items)
    if not has_topics:
        errors.append(f"{path}: add at least one topic abbreviation from topics.md")

    body = FRONT_MATTER.sub("", text, count=1)
    body = CODE_FENCE.sub("", body)
    for image in MARKDOWN_IMAGE.finditer(body):
        if not image.group(1).strip():
            errors.append(f"{path}: Markdown image has no description: {image.group(0)[:80]}")
    for image in HTML_IMAGE.finditer(body):
        alt = ALT_ATTRIBUTE.search(image.group(0))
        if alt is None:
            errors.append(f"{path}: HTML image is missing an alt attribute: {image.group(0)[:80]}")
    return errors


def main() -> int:
    root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
    articles = sorted((root / "posts").glob("*/article.md"))
    if not articles:
        print(f"No posts/*/article.md files found under {root}", file=sys.stderr)
        return 2
    errors = [error for article in articles for error in check_article(article)]
    if errors:
        print("Publishing checklist needs attention:")
        print("\n".join(f"- {error}" for error in errors))
        return 1
    print(f"Publishing checklist passed for {len(articles)} article(s): titles, topics, and image alt descriptions are present.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
