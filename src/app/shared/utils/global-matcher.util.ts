/**
 * A generic, reusable utility for text-to-value mapping using pattern rules.
 * Supports flexible, type-safe matching for any domain.
 */
export interface MatchRule<T> {
  patterns: string[];
  value: T;
  requireAllPatterns?: boolean; // optional, default false
}

/**
 * Matches a text against a list of rules and returns the associated value.
 *
 * @param text The text to match (e.g., project name)
 * @param rules An array of pattern-value rules
 * @param defaultValue A fallback value if no rule matches
 */
export function globalMatcher<T>(
  text: string,
  rules: MatchRule<T>[],
  defaultValue: T
): T {
  if (!text) return defaultValue;

  const lowerText = text.toLowerCase();

  for (const rule of rules) {
    const requireAll = rule.requireAllPatterns ?? false; // default false

    const matchFound = requireAll
      ? rule.patterns.every(p => lowerText.includes(p.toLowerCase()))
      : rule.patterns.some(p => lowerText.includes(p.toLowerCase()));

    if (matchFound) return rule.value;
  }

  return defaultValue;
}

