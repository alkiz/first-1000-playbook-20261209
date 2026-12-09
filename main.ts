// The First $1,000 Playbook
// A realistic one-week plan, written to /output/entry.txt (max 900 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const playbook = [
  "Sell one finished thing, not 'AI services': a 48-hour missed-call rescue pack for busy local clinics and workshops.",
  "Day 1: list 60 nearby businesses whose Google profile has no WhatsApp link or stale hours; send each a 3-line WhatsApp showing the exact gap and a fixed $125 price.",
  "The agent builds the pack—corrected hours, tap-to-chat link, 12 ready replies for price/hours/booking, and a one-page price list—while you approve every message.",
  "Cost to start: $0 beyond a phone and free tools; no ads, no inventory. Eight sales = $1,000.",
  "Take 50% by bank transfer before delivery and 50% on handover, so cash lands inside the week; if fewer than eight buy, you still keep a reusable demo and a list of warm leads for week two.",
].join(" ");

// The gate allows 1..900 characters; fail loudly rather than enter invalid.
if (playbook.length < 1 || playbook.length > 900) {
  throw new Error(`playbook is ${playbook.length} characters, outside 1..900`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", playbook + "\n", "utf8");
