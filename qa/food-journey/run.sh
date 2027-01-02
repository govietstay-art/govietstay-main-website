set -e
(npm run dev > /tmp/dev.log 2>&1 &)
for i in $(seq 60); do curl -sf -o /dev/null http://localhost:3000/local-food && break; sleep 2; done
timeout 240 node qa/food-journey/shots.mjs
tail -20 /tmp/dev.log
