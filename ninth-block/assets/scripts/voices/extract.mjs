// Collects every spoken line of the story: node extract.mjs > lines.json
import { readFileSync } from 'node:fs';
const src = readFileSync('../block9/src/story.js', 'utf8'), out = new Map(), WHO = ['cal','mags','vin','rourke','dez','tolly','thug','pawn','vinp','rourkep','rourkec','eli'];
const str = "'((?:[^'\\\\]|\\\\.)*)'|\"((?:[^\"\\\\]|\\\\.)*)\"";
const add = (who, text, at) => { text = text.replace(/\\(.)/g, '$1'); if (!/[a-z]/i.test(text)) return; const k = who + '|' + text; if (!out.has(k)) out.set(k, { who, text, at }); };
const re = new RegExp("(?:\\[|say\\(|line\\()\\s*'(" + WHO.join('|') + ")',\\s*(?:" + str + ")", 'g'); let m; while ((m = re.exec(src))) add(m[1], m[2] ?? m[3], src.slice(0, m.index).split('\n').length);
const at = src.indexOf('const NOTE = ['), note = src.slice(at, src.indexOf('];', at)), rn = new RegExp("\\n\\s*\\[(?:" + str + "),\\s*\\(m\\)", 'g'); while ((m = rn.exec(note))) add('eli', m[1] ?? m[2], 190);
add('cal', 'Full tank. Always.', 0);
console.log(JSON.stringify([...out.values()], null, 0)); console.error(out.size);
