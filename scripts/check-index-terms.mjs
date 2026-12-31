/**
 * Fast check of the /lab/index/ terms, no site build: node scripts/check-index-terms.mjs
 * Fails on the same problems as the build, including "see" links to terms that do not exist.
 */
import { readTerms } from '../src/lib/index-terms.mjs';

const { terms, errors, warnings } = readTerms();
const print = (label, lines) => lines.length && console.log(`${label} (${lines.length})\n  ${lines.join('\n  ')}\n`);

print('Notes', warnings);
print('Errors', errors);

const byField = terms.reduce((n, t) => ({ ...n, [t.field]: (n[t.field] ?? 0) + 1 }), {});
console.log(`${terms.length} terms, ${errors.length} errors`, byField);
process.exitCode = errors.length ? 1 : 0;
