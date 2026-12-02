#!/usr/bin/env bash
# 把 super-pm 的每个技能单独链接到目标技能目录（每个技能一个顶层目录）。
# 原因：Claude Code 等工具只扫描技能目录的第一层，
#       只链接整个 skills/ 时只能发现根入口 super-pm，发现不了 60 个子技能。
# 用法: bash scripts/link-skills.sh <目标技能目录>
#   例: bash scripts/link-skills.sh ~/.claude/skills
# 可重复执行：已指向本仓库的链接会被更新；同名的普通目录或指向别处的链接不会被覆盖。

set -euo pipefail

TARGET="${1:-}"
if [ -z "$TARGET" ]; then
  echo "用法: bash scripts/link-skills.sh <目标技能目录>  (如 ~/.claude/skills)" >&2
  exit 1
fi

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILLS_ROOT="$REPO_ROOT/skills"
mkdir -p "$TARGET"

linked=0
skipped=0
while IFS= read -r skill_md; do
  dir="$(dirname "$skill_md")"
  if [ "$dir" = "$SKILLS_ROOT" ]; then
    name="super-pm"
  else
    name="$(basename "$dir")"
  fi
  dest="$TARGET/$name"
  if [ -L "$dest" ]; then
    current="$(readlink "$dest")"
    case "$current" in
      "$SKILLS_ROOT"*) rm "$dest" ;;
      *) echo "跳过 $name：已存在指向其他位置的链接 ($current)" >&2; skipped=$((skipped + 1)); continue ;;
    esac
  elif [ -e "$dest" ]; then
    echo "跳过 $name：已存在同名目录或文件 ($dest)" >&2
    skipped=$((skipped + 1))
    continue
  fi
  ln -s "$dir" "$dest"
  linked=$((linked + 1))
done < <(find "$SKILLS_ROOT" -name SKILL.md -not -path '*/references/*' | sort)

echo "已链接 $linked 个技能到 $TARGET（跳过 $skipped 个）。重启客户端后生效。"
