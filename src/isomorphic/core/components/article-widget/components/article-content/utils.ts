import { constants } from "./constants";

export function isSafeUrl(url: string) {
  try {
    const { protocol } = new URL(url);
    return constants.protocols.some((allowed) => allowed === protocol);
  } catch {
    return true;
  }
}
