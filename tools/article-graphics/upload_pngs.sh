#!/bin/zsh
# Usage: upload_pngs.sh <dir> <pageId> <uuid...> — POSTs <dir>/logos-up/<slug>.png (list.txt order) to each Figma upload URL.
d=$1; pg=$2; shift 2; slugs=($(cut -d'|' -f1 $d/list.txt)); i=1
for u in "$@"; do s=$slugs[$i]; (r=$(curl -s -o /dev/null -w '%{http_code}' -F "file=@$d/logos-up/$s.png;type=image/png" "https://mcp.figma.com/mcp/upload/$u/submit?scaleMode=FIT&currentPageId=${pg/:/%3A}"); echo -n "$s:$r ") & i=$((i+1)); done; wait; echo
