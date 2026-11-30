#!/usr/bin/env bash
# super-pm 版本号同步脚本
# skills/VERSION 为版本号源头；本脚本只同步版本文件，提交/tag/push 由发布流程执行
# 用法: ./bump-version.sh <新版本号>
#   如: ./bump-version.sh 2.5.0

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VERSION_FILE="${SCRIPT_DIR}/skills/VERSION"

if [ -z "${1:-}" ]; then
  echo "❌ 请指定新版本号"
  echo "用法: ./bump-version.sh <新版本号>"
  echo "示例: ./bump-version.sh 2.5.0"
  exit 1
fi

NEW_VERSION="$1"
# 去掉可能的 v 前缀
NEW_VERSION="${NEW_VERSION#v}"
TAG="v${NEW_VERSION}"

if [[ ! "$NEW_VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "❌ 版本号必须是 X.Y.Z（可选 v 前缀）"
  exit 1
fi

# 检查 tag 是否已存在
if git tag -l "$TAG" | grep -q "$TAG"; then
  echo "❌ tag ${TAG} 已存在"
  echo "   历史 tag 不得覆盖，请选择新的版本号"
  exit 1
fi

# 原地替换：-i.bak 在 macOS(BSD) 与 Linux(GNU) sed 上都可用，替换后删除备份
sed_in_place() {
  sed -i.bak "$1" "$2" && rm -f "$2.bak"
}

# 写入 VERSION 文件（唯一版本号源头）
printf "v%s" "$NEW_VERSION" > "$VERSION_FILE"

# 同步到 repo root VERSION
printf "v%s" "$NEW_VERSION" > "${SCRIPT_DIR}/VERSION"

# 同步技能包说明中的展示版本
sed_in_place "s/\*\*版本\*\*: v[0-9.]*/**版本**: v${NEW_VERSION}/" "${SCRIPT_DIR}/skills/README.md"

# 同步到 package.json
sed_in_place "s/\"version\": \"[0-9.]*\"/\"version\": \"${NEW_VERSION}\"/" "${SCRIPT_DIR}/package.json"

# 同步到 .claude-plugin/plugin.json
sed_in_place "s/\"version\": \"[0-9.]*\"/\"version\": \"${NEW_VERSION}\"/" "${SCRIPT_DIR}/.claude-plugin/plugin.json"

# 同步到 .claude-plugin/marketplace.json
sed_in_place "s/\"version\": \"[0-9.]*\"/\"version\": \"${NEW_VERSION}\"/g" "${SCRIPT_DIR}/.claude-plugin/marketplace.json"

# 同步到 .cursor-plugin/plugin.json
sed_in_place "s/\"version\": \"[0-9.]*\"/\"version\": \"${NEW_VERSION}\"/" "${SCRIPT_DIR}/.cursor-plugin/plugin.json"

# 六个可独立安装的模块插件也属于发布物，不能遗漏。
for plugin_manifest in "${SCRIPT_DIR}"/plugins/*/plugin.json; do
  [ -f "$plugin_manifest" ] || continue
  sed_in_place "s/\"version\": \"[0-9.]*\"/\"version\": \"${NEW_VERSION}\"/" "$plugin_manifest"
done

echo "✅ 版本号已同步至 v${NEW_VERSION}"
echo ""
echo "   skills/VERSION:      v${NEW_VERSION}"
echo "   VERSION (root):      v${NEW_VERSION}"
echo "   package.json:        ${NEW_VERSION}"
echo "   .claude-plugin:      ${NEW_VERSION}"
echo "   .cursor-plugin:      ${NEW_VERSION}"
echo "   plugins/*:          ${NEW_VERSION}"
echo ""
echo "💡 下一步:"
echo "   1. git add -A && git commit -m 'chore: bump version to v${NEW_VERSION}'"
echo "   2. git tag ${TAG}"
echo "   3. git push origin main --tags"
