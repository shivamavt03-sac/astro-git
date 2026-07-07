import type { LocaleDict } from './types';
import { hi } from './hi';
import { ta } from './ta';
import { te } from './te';
import { kn } from './kn';
import { ml } from './ml';
import { bn } from './bn';

export const DICTS: Record<string, LocaleDict> = { hi, ta, te, kn, ml, bn };

export function getDict(code: string): LocaleDict {
  const d = DICTS[code];
  if (!d) throw new Error(`Unknown locale: ${code}`);
  return d;
}
