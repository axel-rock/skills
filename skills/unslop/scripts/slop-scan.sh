#!/usr/bin/env bash
# Flags AI-writing tells in a draft. Hits are prompts to rewrite, not proof.
# Usage: slop-scan.sh <file> [more files]. Exit 1 when anything is flagged.
set -u
[ $# -ge 1 ] || { echo "usage: $0 <draft.md>..." >&2; exit 2; }

hits=0
check() { # label, extended regex
  local out
  out=$(grep -nEi -- "$2" "${files[@]}" 2>/dev/null) || return 0
  hits=$((hits + $(printf '%s\n' "$out" | wc -l)))
  printf '\n## %s\n%s\n' "$1" "$out"
}
files=("$@")

check "Dashes, curly quotes, arrows" $'\u2014|\u2013|[\u201C\u201D\u2018\u2019]|\u2192|\u2935|\u2B07'
check "Negative parallelism (not X, it's Y)" "(is|was|it's|it is|that's|isn't|wasn't)( just| only| really)? not [^.]{1,60}[.,;:] (it's|it is|but|that's|they're)|isn't just|not just [^.]{1,40} but|not only [^.]{1,40} but|\bnot the [a-z]+\. it'?s\b"
check "Mirrored pair (that's the X side. this is the Y side.)" "(that'?s|this is) the [a-z]+ (side|part|half)\.[^.]{0,20}(this|that)( is|'s) the [a-z]+ (side|part|half)"
check "Advice frame (stop/start, the key is)" "\bstop [a-z]+ing\b.{0,40}\bstart\b|\bthe (key|secret|trick) (is|was)\b|\bhere'?s the thing\b"
check "Hinge question" "(^|[.!] )(the result|honestly|why|the catch|the twist|the problem|the answer)\?"
check "Announcement opener" "\bhere'?s (how|what|why)\b|nobody (tells|talks about)|let me explain|let'?s dive|thread:|a thread\b|🧵"
check "Tidy closer / summary" "\b(in short|bottom line|the lesson( here)?( is)?|key takeaways?|to sum up|in conclusion|the takeaway)\b"
check "Puffery" "\b(game[- ]?changer|turning point|lasting impact|testament|pivotal|paradigm|revolution(ary|ize)|reflects? (a )?broader|stands as|serves as|unlock(s|ing)? the|supercharge)\b"
check "Claude-era words" "\b(honest(ly)?|genuine(ly)?|load[- ]bearing|quietly|the shape of|seams?|sit with|the real (problem|question|work|story|win))\b"
check "Old AI words" "\b(delve|tapestry|landscape|crucial|robust|leverag(e|ing)|seamless(ly)?|showcas(e|ing)|underscor(e|es|ing)|foster(ing)?|moreover|furthermore|additionally|it'?s worth noting|intricate|meticulous)\b"
check "Admissions (budget is 1 per piece)" "\b(still haven'?t|not airtight|I was wrong|I messed up|confession|I'?ll admit|to be fair|makes me (a little )?nervous|I wrote (very )?little|embarrass(ed|ing)|I owe myself)\b"
check "Formatting (bold, emoji bullets)" "\*\*[^*]+\*\*|^[[:space:]]*(✅|➡️|👉|⤷|🔥|🚀|💡|👇)"

# 4+ consecutive one-sentence paragraphs (broetry)
for f in "${files[@]}"; do
  awk -v F="$f" '
    /^[[:space:]]*$/ { next }
    /^(#|```|<!--|---|\||- |[0-9]+\. |>)/ { run=0; next }
    { n=gsub(/[.!?]( |$)/,"&"); if (n<=1 && length($0)<120) { run++; if (run==4) { printf "\n## Staccato run (4+ one-line paragraphs)\n%s:%d: %s\n", F, NR, $0; bad=1 } } else run=0 }
    END { exit bad }' "$f" || hits=$((hits + 1))
done

if [ "$hits" -eq 0 ]; then echo "slop-scan: clean"; else printf '\nslop-scan: %d hit(s). Rewrite or deliberately keep with a reason.\n' "$hits"; exit 1; fi
