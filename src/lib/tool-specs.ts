/**
 * The calculators of the site, rendered by components/calc/SpecTool.tsx (full tool) and MiniSim.tsx (mini-simulator).
 * Every answer comes from the engine (lib/engine/placard.ts) and src/data/states.json: the rules of the 50 states and
 * DC as printed on their official forms and pages, read on November 13, 2026. `arg` overrides the default of any field.
 * This file ships to the browser.
 */
import type { ToolSpec, V, Input, ToolOut } from './tool-types';
import { STATES, STATE_OPTIONS, MONTHS, PROFESSIONS, byCode, feeText, permFeeText, altText, lasts, expiry, renewWord, tempRenew, formRef, signer, cost, READ, officeOf, spellOut, type State } from './engine/placard';

const s = (v: V, k: string) => String(v[k]);
const n = (v: V, k: string) => Number(v[k]) || 0;
const MONTHS_LONG = MONTHS;
export const longDate = (iso: string) => `${MONTHS_LONG[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}, ${iso.slice(0, 4)}`;

/** ONE example case for the whole site: a permanent placard issued in Texas in March 2026. */
export const EX = { st: 'TX', type: 'perm', month: 3, year: 2026, birth: 9 } as const;

const STATE = (def: string = EX.st, label = 'Your state'): Input => ({ kind: 'select', id: 'st', label, def, options: STATE_OPTIONS, help: 'Where the person with the disability lives' });
const TYPE: Input = { kind: 'choice', id: 'type', label: 'Placard type', def: EX.type, options: [{ value: 'perm', label: 'Permanent' }, { value: 'temp', label: 'Temporary' }] };
// Testers 2026-11-14, second pass: "Month it was issued" stopped a first-time applicant; the label says what to pick.
const MONTH: Input = { kind: 'select', id: 'm', label: 'Month issued, or this month if new', short: 'issued in', def: String(EX.month), options: MONTHS.map((x, i) => ({ value: String(i + 1), label: x })) };
// A list, not a number field: a number field prints the year with a thousands comma, "2,026" (testers 2026-11-14).
const YEARS = Array.from({ length: 2030 - 2010 + 1 }, (_, i) => String(2030 - i));
const YEAR: Input = { kind: 'select', id: 'y', label: 'Year issued, or this year if new', short: 'year', def: String(EX.year), options: YEARS.map((x) => ({ value: x, label: x })) };
/** Shown only where it changes the answer (testers 2026-11-14, second pass: a birth month asked on a Texas page). */
const BIRTHDAY_STATES = STATES.filter((x) => x.perm.kind === 'birthday').map((x) => x.code);
const BIRTH: Input = { kind: 'select', id: 'b', label: 'Birth month of the placard holder', short: 'birth month', def: String(EX.birth), options: MONTHS.map((x, i) => ({ value: String(i + 1), label: x })), help: `${STATES.filter((x) => x.perm.kind === 'birthday').map((x) => x.name).join(', ').replace(/, ([^,]*)$/, ' and $1')} end the permanent placard on the holder’s birthday`, show: (v) => BIRTHDAY_STATES.includes(String(v.st)) && String(v.type) !== 'temp' };
const typeOf = (v: V) => (s(v, 'type') === 'temp' ? 'temp' : 'perm') as 'perm' | 'temp';
const typeWord = (t: 'perm' | 'temp') => (t === 'perm' ? 'permanent' : 'temporary');
const official = (st: State) => `Source: the official ${st.via === 'direct' ? 'form or page' : 'page'} of ${st.agency}, checked on ${longDate(st.read)}. The date printed on your placard always wins.`;
const signers = (st: State) => `${st.cert.join(', ')}${st.cert_full ? '' : ' (the official page gives no complete list)'}`;
/** What to do when the form prints nothing: in words, never as the large answer (testers 2026-11-14). */
const office = officeOf;
const askOffice = (st: State, lead = 'Not printed on') => `${lead} ${formRef(st)}: ask ${office(st)} before you go`;
/** "Form REG 195" at the start of a line. */
const FormRef = (st: State) => { const f = formRef(st); return f.charAt(0).toUpperCase() + f.slice(1); };

type Arg = Record<string, number | string>;
const lcDoc = (x: string) => x.charAt(0).toLowerCase() + x.slice(1);
/** Agency abbreviations spelled out at their first use in the card, in reading order (testers 2026-11-14, second pass). */
function clarify(o: ToolOut): ToolOut {
  const texts = [o.label, o.value, o.sub ?? '', ...o.rows.map((r) => r[1]), o.note ?? ''];
  const x = spellOut(texts);
  let k = 3;
  return { ...o, label: x[0], value: x[1], sub: o.sub === undefined ? undefined : x[2], rows: o.rows.map((r) => [r[0], x[k++], r[2]] as [string, string, number?]), note: o.note === undefined ? undefined : x[k] };
}
function spec(inputs: Input[], arg: Arg, run: (v: V) => ToolOut): ToolSpec {
  return {
    inputs: inputs.map((i) => (arg[i.id] === undefined ? i : { ...i, def: (i.kind === 'choice' || i.kind === 'select') ? String(arg[i.id]) : Number(arg[i.id]) } as Input)),
    run: (v) => clarify(run(v)),
  };
}
const AIDE_DATE = 'change your state, type or date to see your own result';

/** The answer for one state and one placard type: form, cost, length, end date, who signs, renewal. */
function answer(v: V, home = false): ToolOut {
  const st = byCode(s(v, 'st')), t = typeOf(v);
  const fee = t === 'perm' ? st.perm.fee : st.temp.fee;
  const end = expiry(st, t, n(v, 'y'), n(v, 'm'), n(v, 'b'));
  const long = lasts(st, t), longKnown = t === 'temp' || st.perm.kind !== null;
  // The large answer is always something known: the fee, else the end date, else the form to fill in. When it is not
  // the fee, its label says so in words (testers 2026-11-14, second pass: "March 2029" read as a filing deadline).
  const head: [string, string, string] = fee !== null
    ? [`${st.name}, ${typeWord(t)} placard: cost`, feeText(fee), longKnown ? `${long} · ${formRef(st)}` : `${FormRef(st)}; the form prints no end date`]
    : end.year !== null || (t === 'perm' && (st.perm.kind === 'none' || st.perm.kind === 'life'))
      ? [end.year !== null ? `${st.name}, ${typeWord(t)} placard: valid until` : `${st.name}, ${typeWord(t)} placard: ends`, end.year !== null ? end.text : end.text.split(':')[0], `${askOffice(st, 'Cost not printed on')}. Lasts: ${lcDoc(long)}.`]
      : [`${st.name}, ${typeWord(t)} placard: form to fill in`, st.form, longKnown ? `${long}. ${askOffice(st, 'Cost not printed on')}.` : `The form prints neither the cost nor how long it lasts: ask ${office(st)} before you go.`];
  return {
    label: head[0], value: head[1], sub: head[2],
    rows: [
      ['Cost', feeText(fee, st)],
      // Ohio: the second long-term placard, beside the standard one computed here.
      ...(t === 'perm' && altText(st) ? [['Also sold', altText(st)!] as [string, string]] : []),
      ['Form to fill in', st.form],
      ['How long it lasts', long],
      ['Ends around', end.text],
      ['Who can sign the medical part', signers(st)],
      t === 'perm' ? [st.renew_word ? 'Renewal' : 'New medical form to renew?', renewWord(st)] : ['When it ends', tempRenew(st)],
      ['Where to apply', st.where],
    ],
    note: official(st),
    example: `Example: a ${typeWord(t)} placard issued in ${MONTHS[n(v, 'm') - 1]} ${n(v, 'y')} in ${st.name}`,
    exampleAide: AIDE_DATE,
    // On the home page, the way on to the state's own page (tester 1, 2026-11-14, second pass).
    link: home ? { href: `/en/${st.slug}/`, label: `Open the ${st.name} page: the official form, who signs, how to renew` } : undefined,
  };
}

const SPECS: Record<string, (arg?: Arg) => ToolSpec> = {
  /** Home and state pages: everything about one state's placard. */
  all: (arg = {}) => spec([STATE(), TYPE, MONTH, YEAR, BIRTH], arg, (v) => answer(v, true)),
  state: (arg = {}) => spec([STATE(), TYPE, MONTH, YEAR, BIRTH], arg, (v) => answer(v)),

  /** Renewal: when it ends, and whether the doctor must sign again. */
  renew: (arg = {}) => spec([STATE(), TYPE, MONTH, YEAR, BIRTH], arg, (v) => {
    const st = byCode(s(v, 'st')), t = typeOf(v);
    const end = expiry(st, t, n(v, 'y'), n(v, 'm'), n(v, 'b'));
    const never = t === 'perm' && (st.perm.kind === 'none' || st.perm.kind === 'life');
    const doctor = t === 'temp' ? 'A new application with a new certification' : renewWord(st);
    const known = end.year !== null || never || st.perm.kind === 'provider' || st.perm.kind === 'local' || (t === 'temp' && st.temp.months === null);
    // An end date the form does not print is said in words under a known answer (the doctor question, else the form).
    const head: [string, string] = known ? [`${st.name}: your ${typeWord(t)} placard ends`, end.year ? end.text : end.text.split(':')[0]]
      : st.renew_doctor === 'yes' ? [`${st.name}: a new medical form to renew?`, 'Yes'] : st.renew_doctor === 'no' ? [`${st.name}: a new medical form to renew?`, 'No'] : [`${st.name}: the form to fill in`, st.form];
    return {
      label: head[0], value: head[1],
      sub: !known ? `The form prints no end date: look at the date on your placard, or ask ${office(st)}.` : t === 'perm' ? `Renewal: ${lcDoc(doctor)}` : `Temporary placards: ${lcDoc(tempRenew(st))}`,
      rows: [
        ['Ends', end.text],
        [st.renew_word && t === 'perm' ? 'Renewal' : 'New medical form to renew?', doctor],
        ['What the state says', t === 'perm' ? st.renew_text : tempRenew(st)],
        ['Renewal fee', never ? 'Nothing to renew' : t === 'perm' ? feeText(st.perm.fee, st) : feeText(st.temp.fee, st)],
        ['Form', st.form],
      ],
      note: official(st),
      example: `Example: a ${typeWord(t)} placard issued in ${MONTHS[n(v, 'm') - 1]} ${n(v, 'y')} in ${st.name}`,
      exampleAide: AIDE_DATE,
    };
  }),

  /** Temporary against permanent, side by side, for one state. */
  temp: (arg = {}) => spec([STATE()], arg, (v) => {
    const st = byCode(s(v, 'st'));
    return {
      label: st.temp.months === null ? `${st.name}: temporary placard` : `${st.name}: longest temporary placard`, value: st.temp.months === null ? 'Set by the signer' : `${st.temp.months} months`,
      sub: st.temp.fee === null ? `Temporary: ${lcDoc(feeText(st.temp.fee, st))}` : `Temporary: ${feeText(st.temp.fee)} · permanent: ${permFeeText(st)}`,
      rows: [['Temporary placard lasts', lasts(st, 'temp')], ['Temporary placard costs', feeText(st.temp.fee, st)], ['After it ends', tempRenew(st)], ['Permanent placard lasts', lasts(st, 'perm')]],
      table: { caption: `${st.name}: permanent and temporary placards compared`, headers: ['', 'Temporary', 'Permanent'], rows: [['Lasts', lasts(st, 'temp'), lasts(st, 'perm')], ['Costs', feeText(st.temp.fee, st), permFeeText(st)], ['Renewal', tempRenew(st), renewWord(st)]], align: ['l', 'l', 'l'] },
      note: official(st),
      example: `Example: ${st.name}`,
      exampleAide: 'change the state to see your own result',
    };
  }),

  /** Can my doctor, PA, nurse practitioner, chiropractor… sign the form? */
  signer: (arg = {}) => spec([STATE(), { kind: 'select', id: 'pro', label: 'Who would sign', def: 'np', options: PROFESSIONS.map((p) => ({ value: p.value, label: p.label })) }], arg, (v) => {
    const st = byCode(s(v, 'st')), p = PROFESSIONS.find((x) => x.value === s(v, 'pro'))!;
    const r = signer(st, p.value);
    // Testers 2026-11-14, second pass: a large "Not named" read as a refusal; it is an open question for the office.
    const word = { yes: 'Yes', limited: 'Yes, with a limit', no: 'Not on the list', unclear: 'Ask first' }[r.v];
    return {
      label: `${st.name}: can a ${p.label.replace(/ \(.*\)/, '').toLowerCase()} sign?`, value: word,
      sub: r.v === 'yes' ? `Named on ${formRef(st)}` : r.v === 'limited' ? `Named with a limit: ${r.line}` : r.v === 'no' ? `${FormRef(st)} gives a closed list without this profession` : `The official page names: ${st.cert.join(", ")}, but gives no full list: ask ${office(st)} before you go`,
      rows: [['Professions named', signers(st)], ['Form', st.form], ['Where to apply', st.where]],
      note: official(st),
      example: `Example: a ${lcDoc(p.label)} in ${st.name}`,
      exampleAide: 'pick your state and the profession to see your own answer',
    };
  }),

  /** Driving to another state with your placard. */
  travel: (arg = {}) => spec([
    STATE(EX.st, 'State that issued your placard'),
    { kind: 'select', id: 'to', label: 'State you visit or move to', def: 'CA', options: STATE_OPTIONS },
    // Tester 2026-12-20: a visit and a move are two questions; the visitor says which before any form is named.
    { kind: 'choice', id: 'why', label: 'Trip or move', def: 'trip', options: [{ value: 'trip', label: 'Visiting' }, { value: 'move', label: 'Moving there' }], wide: true },
  ], arg, (v) => {
    const from = byCode(s(v, 'st')), to = byCode(s(v, 'to'));
    const a = (st: State) => `${/^[AEIO]/.test(st.name) ? 'an' : 'a'} ${st.name}`; // "an Alaska placard", "a Utah placard"
    const both = (st: State) => `Permanent: ${lcDoc(lasts(st, 'perm'))}. Temporary: ${lcDoc(lasts(st, 'temp'))}.`;
    const note = `Recognition in other states: 23 CFR 1235.8, read on ${longDate(READ)}. ${official(to)}`;
    // Same state on both sides: no trip rule, no move to file; the useful next step is renewal.
    if (from.code === to.code) return {
      label: `${from.name} placard in ${from.name}`, value: 'Valid at home',
      sub: 'Same state on both sides: nothing to check for a trip and no move to file. Pick another state to see the rule there.',
      rows: [[`How long ${a(from)} placard is valid`, `${both(from)} The date printed on it wins.`], ['When it ends', renewWord(from)]],
      links: [{ href: '/en/handicap-placard-renewal/', label: `Renewing ${a(from)} placard`, carry: { st: from.code } }],
      note: official(from), example: `Example: ${a(from)} placard used in ${from.name}`,
    };
    if (s(v, 'why') === 'move') return {
      label: `Moving to ${to.name} with ${a(from)} placard: form to file`, value: to.form,
      sub: `A new resident applies in ${to.name}: ${to.form_title}. Until then, your ${from.name} placard is still recognized for parking.`,
      rows: [['Where to apply', to.where], ['Who can sign the medical part', signers(to)], ['Cost of a permanent placard', permFeeText(to)], [`How long ${a(to)} placard lasts`, both(to)]],
      links: [
        { href: to.form_url ?? to.page, label: `${FormRef(to)} on the site of ${to.agency}`, ext: true },
        { href: '/en/how-to-get-a-handicap-placard/', label: `Applying after a move? The four steps in ${to.name}`, carry: { st: to.code } },
      ],
      note, example: `Example: moving from ${from.name} to ${to.name}`,
    };
    return {
      label: `${from.name} placard on a visit to ${to.name}`, value: 'Recognized',
      sub: 'For parking in spaces reserved for people with disabilities. The federal rule covers permanent placards, temporary placards and disability license plates. Nothing to file before a trip.',
      rows: [
        ['Rules while you are parked', `${to.name} and its cities decide: meters, time limits, local permits. A meter that is free at home is not free everywhere.`],
        [`Validity of your ${from.name} placard`, `${both(from)} This is the life of the placard, not a limit on your visit.`],
        ['Length of the visit', `The federal rule prints no limit. If you settle in ${to.name}, choose "Moving there".`],
        [`Who to ask in ${to.name}`, to.agency],
      ],
      links: [{ href: to.page, label: `Official page of ${to.agency}`, ext: true }, { href: `/en/${to.slug}/`, label: `${to.name} placard rules on this site` }],
      note, example: `Example: ${a(from)} placard used on a visit to ${to.name}`,
    };
  }),

  /** What the placards cost, one or two. */
  cost: (arg = {}) => spec([STATE(), TYPE, { id: 'q', label: 'Number of placards', def: 1, max: 2, help: 'You may ask for a second one' }], arg, (v) => {
    const st = byCode(s(v, 'st')), t = typeOf(v), q = Math.max(1, Math.min(2, Math.round(n(v, 'q')) || 1));
    const c = cost(st, t, q);
    return {
      label: c === null ? `${st.name}: ${typeWord(t)} placard, form to fill in` : `${st.name}: ${q} ${typeWord(t)} placard${q > 1 ? 's' : ''}`, value: c === null ? st.form : c === 0 ? 'Free' : feeText(c),
      sub: c === null ? `${askOffice(st, 'Cost not printed on')}` : `${feeText(t === 'perm' ? st.perm.fee : st.temp.fee)} each · ${lasts(st, t)}`,
      rows: [['Each placard', feeText(t === 'perm' ? st.perm.fee : st.temp.fee, st)], ['Placards', String(q)], ['Total', c === null ? 'Ask the office (see above)' : feeText(c)], ['Lasts', lasts(st, t)], ['Other placard type', `${typeWord(t === 'perm' ? 'temp' : 'perm')}: ${feeText(t === 'perm' ? st.temp.fee : st.perm.fee, st)}`]],
      note: `${official(st)} Office service fees and license plates are not included.`,
      example: `Example: ${q} ${typeWord(t)} placard in ${st.name}`,
    };
  }),

  /** How to get one: the steps for a state. */
  steps: (arg = {}) => spec([STATE(), TYPE], arg, (v) => {
    const st = byCode(s(v, 'st')), t = typeOf(v);
    return {
      label: `${st.name}: the form to start with`, value: st.form,
      sub: (t === 'perm' ? st.perm.fee : st.temp.fee) === null ? `Cost: ${lcDoc(feeText(null, st))}` : `${feeText(t === 'perm' ? st.perm.fee : st.temp.fee)} · ${lasts(st, t)}`,
      rows: [['Cost', feeText(t === 'perm' ? st.perm.fee : st.temp.fee, st)], ['Lasts', lasts(st, t)]],
      table: { caption: `Getting a ${typeWord(t)} placard in ${st.name}, step by step`, headers: ['Step', 'What to do'], rows: [
        ['1', `Get ${formRef(st)} (${st.form_title}) from ${st.agency}.`],
        ['2', 'Fill in your part: name, address, driver’s license or ID number.'],
        ['3', `Have the medical part signed by one of: ${signers(st)}.`],
        ['4', `Hand it in at ${st.where}${(t === 'perm' ? st.perm.fee : st.temp.fee) ? `, with ${feeText(t === 'perm' ? st.perm.fee : st.temp.fee)} per placard` : ''}.`],
      ], align: ['l', 'l'] },
      note: official(st),
      example: `Example: a ${typeWord(t)} placard in ${st.name}`,
      links: [
        ...(st.form_url ? [{ href: st.form_url, label: `${FormRef(st)} on the site of ${st.agency}`, ext: true }] : []),
        { href: '/en/handicap-placard-in-another-state/', label: 'Traveling with a placard you already have? The rule in another state', carry: { st: st.code } },
      ],
    };
  }),
};

export function getTool(kind: string, arg?: Arg): ToolSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`Unknown tool ${kind}`);
  return f(arg);
}
export const TOOL_KINDS = Object.keys(SPECS);
export { STATES };
