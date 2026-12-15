// Entry for "Bitcoin Next Friday: One Number, One Reason" (make.fun).
// Writes one line (1-160 characters) to /output/entry.txt: one exact USD
// price for next Friday plus the single reason behind it. Spot was about
// $45,634 on 2026-12-15 after a multi-day drop, so the call is a modest
// oversold bounce rather than a trend reversal.
import { mkdirSync, writeFileSync } from "node:fs";

const FRIDAY_CALL = `$46,280 — after a sharp oversold drop, short covering and dip-buying should lift BTC modestly by Friday without reversing the downtrend.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FRIDAY_CALL, "utf8");
