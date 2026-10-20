import type { ActivityKind } from './activity';

export interface ActivityColorSetting {
  color?: string;
  opacity?: number;
}

export type ActivityColors = Partial<Record<ActivityKind, ActivityColorSetting>>;

export const defaultActivityOpacity = 10;

export function normalizeActivityColors(value: unknown): ActivityColors {
  if (typeof value !== 'object' || value === null) return {};
  const entries = value as Record<string, unknown>;
  const result: ActivityColors = {};
  for (const kind of ['created', 'modified', 'opened'] as const) {
    const entry = entries[kind];
    if (typeof entry !== 'object' || entry === null) continue;
    const preference = entry as Record<string, unknown>;
    const color = typeof preference.color === 'string' &&
      /^#[0-9a-f]{6}$/i.test(preference.color) ? preference.color.toLowerCase() : undefined;
    const opacity = typeof preference.opacity === 'number' &&
      Number.isInteger(preference.opacity) && preference.opacity >= 0 && preference.opacity <= 100
      ? preference.opacity : undefined;
    if (color !== undefined || opacity !== undefined) result[kind] = { color, opacity };
  }
  return result;
}
