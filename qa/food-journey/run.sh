set -e
up() { for i in $(seq 40); do curl -sf -o /dev/null http://localhost:$1/local-food && return; sleep 1; done; }
npm run build > /tmp/b.log 2>&1 || { tail -40 /tmp/b.log; exit 1; }
(npx next start -p 3000 > /tmp/s.log 2>&1 &)
case "$1" in
  func) up 3000; timeout 400 node qa/food-journey/func.mjs;;
  clip-*) sudo apt-get install -y -qq ffmpeg > /dev/null 2>&1; up 3000; timeout 700 node qa/food-journey/clip.mjs ${1#clip-};;
  perf) git fetch -q --depth 1 origin main; git worktree add -q /tmp/main FETCH_HEAD; git -C /tmp/main log -1 --format='main %h'; cp -r node_modules /tmp/main/; (cd /tmp/main && npm run build > /tmp/b2.log 2>&1 && (npx next start -p 3001 > /tmp/s2.log 2>&1 &)); up 3000; up 3001; timeout 500 node qa/food-journey/perf.mjs;;
esac
