#!/usr/bin/env bash
# 找到可用的 Node，找不到就自动装一份，最后在标准输出打印 node 的路径。
# 装在 ~/.super-pm/ 里，只给 super-pm 用：不需要管理员密码，不改 PATH，删掉该目录即卸载。
# 进度和错误写到标准错误。升级版本时，同时更新 VERSION 和下面六个官方 SHA-256
#（来自 https://nodejs.org/dist/<版本>/SHASUMS256.txt）。

VERSION="v24.24.0"
say() { echo "$*" >&2; }

os="$(uname -s)"
min=18
[[ "$os" == "Linux" ]] && min=20   # Linux 上监听子目录需要 20 以上

usable() {
  local major
  major="$("$1" -p 'process.versions.node.split(".")[0]' 2>/dev/null)" || return 1
  [[ "$major" =~ ^[0-9]+$ ]] && (( major >= min ))
}

exe="node"
case "$os" in MINGW*|MSYS*|CYGWIN*) exe="node.exe" ;; esac
dir="$HOME/.super-pm/node-$VERSION"

# 桌面应用启动的终端常常拿不到完整 PATH，所以常见位置也看一眼
for c in "$(command -v node 2>/dev/null)" "$dir/$exe" /opt/homebrew/bin/node /usr/local/bin/node "$HOME/.volta/bin/node" "$HOME"/.nvm/versions/node/*/bin/node; do
  if [[ -n "$c" && -x "$c" ]] && usable "$c"; then echo "$c"; exit 0; fi
done

# Windows 的 32 位兼容环境会报错误的架构，优先看 PROCESSOR_ARCHITEW6432
arch="${PROCESSOR_ARCHITEW6432:-$(uname -m)}"
case "$arch" in arm64|aarch64|ARM64) arch="arm64" ;; x86_64|amd64|AMD64) arch="x64" ;; esac
case "$os-$arch" in
  Darwin-arm64) file="node-$VERSION-darwin-arm64.tar.gz"; sha="a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14" ;;
  Darwin-x64)   file="node-$VERSION-darwin-x64.tar.gz";   sha="584e8ea7a28ae61bd74d550c23883026b6febf7c0def35588a0ff62128875272" ;;
  Linux-arm64)  file="node-$VERSION-linux-arm64.tar.gz";  sha="b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8" ;;
  Linux-x64)    file="node-$VERSION-linux-x64.tar.gz";    sha="dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937" ;;
  MINGW*-arm64|MSYS*-arm64|CYGWIN*-arm64) file="win-arm64/node.exe"; sha="d195496fd982b3eb399836039a4e94a110c887aa500d33ac3e4c0a4f347de096" ;;
  MINGW*-x64|MSYS*-x64|CYGWIN*-x64)       file="win-x64/node.exe";   sha="48d1892809ac34d21aed7b21b3fbf6d6a4273b34a6637215e02f2d8fcefcb38e" ;;
  *) say "这台电脑的系统（${os} ${arch}）暂时不支持自动安装。"; exit 1 ;;
esac

if ! command -v curl >/dev/null 2>&1; then say "这台电脑缺少下载工具 curl，没法自动安装。"; exit 1; fi
if command -v shasum >/dev/null 2>&1; then digest() { shasum -a 256 "$1" | cut -d' ' -f1; }
elif command -v sha256sum >/dev/null 2>&1; then digest() { sha256sum "$1" | cut -d' ' -f1; }
else say "这台电脑没法核对下载文件是否完整，为安全起见没有安装。"; exit 1; fi

mkdir -p "$HOME/.super-pm" || { say "没法创建 $HOME/.super-pm 文件夹。"; exit 1; }
tmp="$(mktemp -d "$HOME/.super-pm/.download.XXXXXX")" || exit 1
trap 'rm -rf "$tmp"' EXIT

say "第一次用预览，正在自动准备运行环境（约 50-90 MB，只装这一次）……"
got=""
# 官网太慢或连不上就换国内镜像。两边都按同一个官方 SHA-256 核对，对不上就不用
for base in https://nodejs.org/dist https://npmmirror.com/mirrors/node; do
  if curl -fsSL --proto '=https' --proto-redir '=https' --connect-timeout 10 --speed-limit 50000 --speed-time 15 --max-time 480 -o "$tmp/pkg" "$base/$VERSION/$file" 2>/dev/null; then
    if [[ "$(digest "$tmp/pkg")" == "$sha" ]]; then got=1; break; fi
    say "下载的文件核对不上，已丢弃。"
  fi
  rm -f "$tmp/pkg"
  [[ "$base" == *nodejs.org* ]] && say "官网下载不顺，换国内镜像再试……"
done
if [[ -z "$got" ]]; then say "下载没成功，多半是网络问题。换个网络再试一次就行。"; exit 1; fi

mkdir "$tmp/out"
if [[ "$file" == *.tar.gz ]]; then
  top="${file%.tar.gz}"
  tar -xzf "$tmp/pkg" -C "$tmp" "$top/bin/node" "$top/LICENSE" && mv "$tmp/$top/bin/node" "$tmp/out/node" && mv "$tmp/$top/LICENSE" "$tmp/out/LICENSE"
else
  mv "$tmp/pkg" "$tmp/out/node.exe"
fi || { say "解压没成功，可能是磁盘空间不够。"; exit 1; }
chmod +x "$tmp/out/$exe"
if ! usable "$tmp/out/$exe"; then say "装好了但在这台电脑上跑不起来，可能是系统版本太旧。"; exit 1; fi

# 两个窗口同时安装时，后完成的直接用先装好的那份。
# Windows 的杀毒软件会短暂占用刚下载的程序，这时搬不动，等一等再试
placed=""
for _ in {1..30}; do
  if [[ -x "$dir/$exe" ]] && usable "$dir/$exe"; then placed=1; break; fi
  if rm -rf "$dir" 2>/dev/null && mv "$tmp/out" "$dir" 2>/dev/null; then placed=1; break; fi
  sleep 1
done
if [[ -z "$placed" ]]; then say "没法写入 ${dir}，可能被杀毒软件拦住了，过一会儿再试一次。"; exit 1; fi
say "准备好了。"
echo "$dir/$exe"
