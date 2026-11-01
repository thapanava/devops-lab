# DevOps lab log

## 2026-11-01 · Session 1 · Docker install, containers as processes

### 1. A container is a host process
- Predicted:
- Saw:
- Why:

### 4. Default --memory allows double, via swap
- Predicted: --memory-swap 50m would halve total-vm
- Saw: total-vm 102 MB by default, 52 MB with --memory-swap 50m; anon-rss ~50 MB both times
- Why: without --memory-swap, Docker allows swap equal to the memory limit. A hard cap needs --memory-swap = --memory

### Open questions
- --cpus 2 vs --cpuset-cpus 0,1: how many nginx workers?
