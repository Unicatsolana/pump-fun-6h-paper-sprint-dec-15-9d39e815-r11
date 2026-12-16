# Test results — entry 11 (e11)

Cutoff being fought: live dev leaderboard, paid 10, rank 10 cutoff
**+91.82 SOL**. Incumbent e10: dev grade-local +85.68 (gap -6.14),
rolling 6h median +10.93, top quartile +17.01, worst -1.74,
guardrails 7/7, predicted dev rank 11-13, outside paid. Parameter
tuning on e10's axes was exhausted (~160 variants in e10 alone),
so e11 changed structure. Measurement is the e9/e10 way: seven
rolling 6h windows (3h step, fresh 10 SOL, mints created inside
the window) with the pilot local engine, median and top quartile
(6th of 7 sorted) as targets, guardrail pass as constraint, dev
sim means over failed-tx keys plus official grade-local.

## Structures measured and rejected

All against e10 (med +10.93, q3 +17.01, dev sim 2-key +86.19):

| Structure | Roll med | Roll q3 | Pass | Dev sim |
|---|---|---|---|---|
| Continuous breadth churn (probe cap 3%, reentry) | -2.51 | -1.66 | 6/7 | -4.93 |
| Probe-promote guardrail lane, all slots | -2.37 | +2.63 | 4/7 | -5.55 |
| Scalper churn, low bank rungs | -8.36 | -7.71 | 0/7 | -9.46 |
| Breakout pyramid adds at new highs (2.2x cost) | +8.43 | +16.55 | 7/7 | +55.74 |
| Equity-compounding size (log scale) | +10.41 | +14.09 | 7/7 | +42.28 |
| Winner-only compounding | +10.93 | +17.01 | 7/7 | +76.12 |
| Winner reentry (60-slot cooldown) | +10.93 | +16.00 | 7/7 | +86.10 |
| Confirmation-delayed seed entries (30 slots) | +7.69 | +15.74 | 7/7 | +65.02 |
| Early sniper scout (equity 15, reentry allowed) | +10.45 | +16.68 | 7/7 | +73.05 |
| Dynamic seed wave (+2 coins / 10 SOL equity) | +9.78 | +15.82 | 7/7 | +59.69 |

Breadth for its own sake loses: 1.25% curve fees each way plus
impact eat probes on merely-active coins, and a tiny position
marks a coin held-before, barring it from the seed ladder later.
Breakout adds buy the top. Compounding size oversizes seeds and
starves breadth (dev mints 107 -> 37).

## What shipped: conviction sizing

Offline feature study (345 coins at first seed-lane qualification):
top-quartile decayed entry flow (>= 13.9 SOL) reached a 2x forward
mark 24% of the time, bottom quartile (<= 5.3) 12%; reserve and
average buy size showed the same split. So e11 scales each
position's cost target by entry flow, `clamp(1 + 0.3*(flow/8 - 1),
0.7, 1.3)`, read once at entry, fading to no scale as equity grows
15 -> 30 SOL. Unclamped conviction (cap 1.8) raised the median to
+13.43 but broke the drawdown guardrail in one window (DD 0.58)
and cut dev to +65.63; the clamp plus fade keeps the median gain
and passes 7/7. Seed/guardrail flow gate 0.8 -> 3 SOL and sniper
bank 1.15x -> 1.08x ride along (each dev-positive, rolling-neutral
to positive on the candidate).

## Head-to-head vs e10

Rolling 6h, failed-tx key 11: e11 med **+13.75**, q3 **+19.06**,
worst -1.24, pass 7/7, window PnLs +13.7, +0.3, -1.2, +0.5,
+14.2, +19.6, +19.1, trips 27/22/24/26/27/29/28, DD
0.13/0.11/0.24/0.43/0.21/0.21/0.24. e10: med +10.93, q3 +17.01,
worst -1.74. Median beats e10 on all four keys (13.75/10.37/
14.20/9.92 vs 10.93/9.24/9.40/6.99), top quartile on three of
four, guardrails 7/7 on every key.

Dev sim means: 2-key +86.33 vs e10 +86.19, 4-key +80.66 vs
+79.10, 8-key +74.98 vs +74.94, ex-top3 +43.24 (2-key). Fills
2,620, mints 107 (2-key means).

## Official grade-local (kit CLI, process driver, worktree)

```
net PnL   85.662983344 SOL  (return 8.566298334, 90% interval 41.861357208 .. 141.763849689 SOL)
top coins 3 coins made 48% of the gains; without them net PnL is 42.98 SOL
trading   2574 fills over 111 coins, 113 round trips, win rate 0.345132743, max drawdown 0.142722208, 426 rejected, 59 failed
fees      6.503372875 SOL curve + 0.277095000 SOL tx; at 2x fees net PnL 70.063246619 SOL
guardrails met (coins ok: 111 hold a round trip of at least 0.010000000 SOL, over 113 such round trips, drawdown ok)
action_log_sha256 fed84828f5ff785aff7325a027510a0c931cad5eb6708e676e5b6bc1187de232
L1 regrade reproduced byte for byte
```

## Distance to cutoff, honestly

Dev: +85.66 SOL is **6.16 SOL under the +91.82 paid-10 cutoff**,
level with e10's +85.68 (grade -0.02), predicted dev rank still
11-13, outside paid on dev numbers alone. The dev gap did not
close. What improved is the final-window proxy, by a lot:
rolling median +13.75 against +10.93, top quartile +19.06
against +17.01, worst window -1.24 against -1.74, median ahead
on every failed-tx key, guardrails 7/7 everywhere. Predicted
final outcome: paid places if the fresh 6h window holds a runner
the conviction-sized seed lane catches, since top-quartile
windows print +19.1 to +19.6 SOL from 10; a quiet window lands
near the +13.75 median. Caveat: nearby conviction shapes
(K 0.25, cap 1.25) fall off a cliff in dev and median, so the
shipped point sits on a narrow plateau — the multi-key rolling
median is the evidence it is real, not the single-key number.
