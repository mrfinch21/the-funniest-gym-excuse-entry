import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Gym Excuse — one line, a real-sounding excuse for skipping
// the gym today. Bag packed, shoes on — and the knees just held a union
// vote: 2–0, no squats today, on strike until further notice.
const excuse =
  "My gym bag is packed, my shoes are on, and my knees just held a union vote — 2–0, no squats today, they're on strike until further notice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
