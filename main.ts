import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — one line that sells sunscreen to a vampire.
// The pitch promises the one thing a vampire cannot buy: a tan without
// bursting into flames. The proof is the test panel — three counts, two
// duchesses, and one very brave intern — where "counts" does double duty.
function buildPitch(): string {
  const promise = "SPF 5000: tan without bursting into flames.";
  const proof =
    "Tested on three counts, two duchesses, and one very brave intern.";
  return `${promise} ${proof}`;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", buildPitch(), "utf8");

// u-azazex-sell-sunscreen-to-a-vampire-77171bae: second in-session edit; entry unchanged, output identical.
