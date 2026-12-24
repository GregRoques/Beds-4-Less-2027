/** `random` is a number from 0 up to (not including) 1, passed in to keep this pure. */
export const pickRandom = <T>(items: readonly T[], random: number): T | undefined =>
  items[Math.floor(random * items.length)];
