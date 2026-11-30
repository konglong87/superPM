#!/usr/bin/env bash
# SessionStart hook for super-pm plugin
# 注入压缩版路由卡片（完整内容由 Skill 工具按需加载）+ 项目 PM 配置 + 已有产物提示

set -euo pipefail

# Determine plugin root directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]:-$0}")" && pwd)"
PLUGIN_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
NL=$'\n'

# Check for project-specific PM configuration
project_config_message=""
MAX_CONFIG_BYTES=20000
if [ -f "PM-CLAUDE.md" ]; then
    # 限制大小（bash 字符串替换在大文件上极慢），并去掉 JSON 不允许的控制字符（保留 \t \n \r）
    project_config=$(head -c "$MAX_CONFIG_BYTES" "PM-CLAUDE.md" 2>/dev/null | LC_ALL=C tr -d '\000-\010\013\014\016-\037' || true)
    config_size=$(wc -c < "PM-CLAUDE.md" 2>/dev/null | tr -d ' ' || echo 0)
    if [ "${config_size:-0}" -gt "$MAX_CONFIG_BYTES" ]; then
        project_config="${project_config}${NL}${NL}[PM-CLAUDE.md truncated at ${MAX_CONFIG_BYTES} bytes; read the file directly for the rest]"
    fi
    if [ -n "$project_config" ]; then
        project_config_message="${NL}${NL}<project-pm-context>${NL}**Project-specific PM Configuration:**${NL}\`\`\`markdown${NL}${project_config}${NL}\`\`\`${NL}</project-pm-context>"
    fi
fi

# 目录存在只说明有产物，不代表阶段已完成或已验证
docs_status_message=""
if [ -d "docs" ]; then
    existing_stages=""
    for stage in "01-需求调研" "02-方案设计" "03-增长迭代" "04-风控管理"; do
        [ -d "docs/${stage}" ] && existing_stages="${existing_stages}- docs/${stage}/${NL}"
    done

    if [ -n "$existing_stages" ]; then
        docs_status_message="${NL}${NL}<pm-progress>${NL}**Existing PM artifact folders (not proof of completion; check relevance and validity before reuse):**${NL}${existing_stages}${NL}Use \`/pm-selfcheck\` to see detailed progress and recommended next steps.${NL}</pm-progress>"
    fi
fi

# Escape string for JSON embedding using bash parameter substitution
escape_for_json() {
    local s="$1"
    s="${s//\\/\\\\}"
    s="${s//\"/\\\"}"
    s="${s//$'\n'/\\n}"
    s="${s//$'\r'/\\r}"
    s="${s//$'\t'/\\t}"
    printf '%s' "$s"
}

routing_card_content=$(cat "${PLUGIN_ROOT}/skills/start-super-pm/routing-card.md" 2>/dev/null || true)

session_context="<EXTREMELY_IMPORTANT>${NL}You have super-pm - a Product Manager Skills Pack.${NL}${NL}**Below is your routing card for PM skills. For detailed instructions, use the 'Skill' tool to load a specific skill (e.g. Skill pm-brainstorm):**${NL}${NL}${routing_card_content}${project_config_message}${docs_status_message}${NL}</EXTREMELY_IMPORTANT>"
session_context_escaped=$(escape_for_json "$session_context")

# Output context injection as JSON.
# Claude Code: hookSpecificOutput.additionalContext (nested object)
# Cursor: additional_context (snake_case, top-level)
# Other platforms (Copilot CLI etc.): additionalContext (camelCase, top-level, SDK standard)
if [ -n "${CURSOR_PLUGIN_ROOT:-}" ]; then
  printf '{\n  "additional_context": "%s"\n}\n' "$session_context_escaped"
elif [ -n "${CLAUDE_PLUGIN_ROOT:-}" ] && [ -z "${COPILOT_CLI:-}" ]; then
  printf '{\n  "hookSpecificOutput": {\n    "hookEventName": "SessionStart",\n    "additionalContext": "%s"\n  }\n}\n' "$session_context_escaped"
else
  printf '{\n  "additionalContext": "%s"\n}\n' "$session_context_escaped"
fi

exit 0
