// Pump.fun 6H Paper Sprint (Dec 15), entry e11. Wiring only:
// all trading decisions live in strategy.ts, handed to the kit
// SDK shim in vendor/makefun-bot.ts. e11 sizes seed positions
// by entry-flow conviction (clamped, fading as equity grows)
// instead of one flat fraction for every coin; see strategy.ts
// and TEST_RESULTS.md for the tournament record. No clock,
// environment, randomness, or network reads anywhere, so the
// same batch sequence always produces the same orders.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot({ onBatch: createStrategy(DEFAULT_PARAMS) });
