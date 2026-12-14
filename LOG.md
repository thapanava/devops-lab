# DevOps lab log

## 2026-12-14 · Day 1 · Images and containers

### 1. One image, many containers
- Saw: two containers 81.9 kB each (virtual 177 MB); after the change web1 = 115 kB, web2 unchanged;
  web2 still had index.html; recreated web1 had index.html back and new.html gone
- Why:
- Surprise: docker ps hides stopped containers (use -a); a stopped container keeps its changes until rm

### 4. Default --memory allows double, via swap
- Predicted: --memory-swap 50m would halve total-vm
- Saw: total-vm 102 MB by default, 52 MB with --memory-swap 50m; anon-rss ~50 MB both times
- Why: without --memory-swap, Docker allows swap equal to the memory limit. A hard cap needs --memory-swap = --memory

### Open questions
- --cpus 2 vs --cpuset-cpus 0,1: how many nginx workers?
