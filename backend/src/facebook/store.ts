import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export interface Store<T> {
  read: () => Promise<T | null>;
  write: (value: T) => Promise<void>;
}

const isMissing = (error: unknown): boolean => (error as NodeJS.ErrnoException).code === "ENOENT";

/** A JSON file only the server's user can read, replaced in one step so it is never half-written. */
export const createFileStore = <T>(file: string): Store<T> => ({
  read: async () => {
    try {
      return JSON.parse(await readFile(file, "utf8")) as T;
    } catch (error) {
      if (isMissing(error) || error instanceof SyntaxError) return null;
      throw error;
    }
  },
  write: async (value) => {
    await mkdir(path.dirname(file), { recursive: true, mode: 0o700 });
    await writeFile(`${file}.tmp`, JSON.stringify(value, null, 2), { mode: 0o600 });
    await rename(`${file}.tmp`, file);
  },
});
