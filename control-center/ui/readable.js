// Turns a program of the world's language into a formula a person can read.
// The language is described in docs/WORLD_SPECIFICATION.md, section 4.
function parse(text) {
  const words = text.match(/[()]|[^\s()]+/g) || [];
  let at = 0;
  const next = () => {
    const word = words[at];
    at += 1;
    if (word === undefined || word === ')') throw new Error('not a program');
    if (word !== '(') return /^-?\d+$/.test(word) ? Number(word) : word;
    const parts = [];
    while (words[at] !== ')') parts.push(next());
    at += 1;
    return parts;
  };
  const program = next();
  if (at !== words.length) throw new Error('not a program');
  return program;
}

// Numbers are built from 0, 1 and 2 in the language; here they are shown as one number.
function fold(program) {
  if (!Array.isArray(program)) return program;
  const [name, ...given] = program;
  const parts = ['a', 'first', 'piece'].includes(name) ? given : given.map(fold);
  const [x, y] = parts;
  if (typeof x === 'number' && typeof y === 'number') {
    if (name === 'add') return x + y;
    if (name === 'sub') return x - y;
    if (name === 'mul') return x * y;
  }
  return [name, ...parts];
}

// Returns [text, strength]: 3 single value, 2 product, 1 sum, 0 condition.
function show(program) {
  if (typeof program === 'number') return [String(program).replace('-', '−'), program < 0 ? 1 : 3];
  if (typeof program === 'string') return [program, 3];
  const [name, x, y, z] = program;
  const held = (part, least) => {
    const [text, strength] = show(part);
    return strength >= least ? text : `(${text})`;
  };
  switch (name) {
    case 'add': return typeof y === 'number' && y < 0 ? [`${held(x, 1)} − ${-y}`, 1] : [`${held(x, 1)} + ${held(y, 1)}`, 1];
    case 'sub': return [`${held(x, 1)} − ${held(y, 2)}`, 1];
    case 'mul': return JSON.stringify(x) === JSON.stringify(y) ? [`${held(x, 3)}²`, 2] : [`${held(x, 2)}·${held(y, 2)}`, 2];
    case 'div': return [`⌊${held(x, 1)} / ${held(y, 3)}⌋`, 3];
    case 'mod': return [`(${held(x, 2)} mod ${held(y, 3)})`, 3];
    case 'if': return [`${held(y, 1)} if ${held(x, 1)} > 0, else ${held(z, 1)}`, 0];
    case 'sum': return [`Σ(${show(x)[0]})`, 3];
    case 'prod': return [`Π(${show(x)[0]})`, 3];
    case 'a': return [`a(n−${x})`, 3];
    case 'first': return [`start${x + 1}`, 3];
    case 'loop': return [`[from s = ${show(z)[0]}, ${held(y, 3)} times: s → ${show(x)[0]}]`, 3];
    case 'piece': return [`${x}(${program.slice(2).map((part) => show(part)[0]).join(', ')})`, 3];
    default: throw new Error(`unknown part ${name}`);
  }
}

const same = (one, two) => JSON.stringify(one) === JSON.stringify(two);

export function readable(text) {
  let program = fold(parse(text));
  let given = 0;
  // (if n RULE (first 0)) and (if (sub n 1) RULE (first 1)) only say that the first terms are given
  while (given < 2 && Array.isArray(program) && program[0] === 'if'
    && same(program[1], given ? ['sub', 'n', 1] : 'n') && same(program[3], ['first', given])) {
    program = program[2];
    given += 1;
  }
  const start = given ? `, first ${given === 1 ? 'term' : 'two terms'} given` : '';
  return `a(n) = ${show(program)[0]}${start}`;
}
