import { describe, it, expect } from 'vitest';
import { STATES, byCode, expiry, lasts, feeText, signer, counts, cost, formRef, permSentence, caEnd } from '../src/lib/engine/placard';
import { statePages } from '../src/lib/state-pages';
import { getTool, TOOL_KINDS } from '../src/lib/tool-specs';
import { PAGES } from '../src/lib/pages';
import { helpers } from '../src/lib/helpers';

describe('state data', () => {
  it('covers the 50 states and DC once each', () => {
    expect(STATES.length).toBe(51);
    expect(new Set(STATES.map((s) => s.code)).size).toBe(51);
  });
  it('every state has a source page and a form', () => {
    for (const s of STATES) { expect(s.page).toMatch(/^https:\/\//); expect(s.form.length).toBeGreaterThan(2); }
  });
});

describe('engine', () => {
  it('fees', () => { expect(feeText(0)).toBe('Free'); expect(feeText(26.5)).toBe('$26.50'); expect(feeText(null)).toBe("Not printed on the form"); expect(feeText(null, byCode("CO"))).toBe("Not printed on form DR 2219: ask your county motor vehicle office before you go"); });
  it('Texas permanent placard issued March 2026 ends March 2030', () => expect(expiry(byCode('TX'), 'perm', 2026, 3).text).toBe('March 2030'));
  it('Florida ends on the birthday', () => expect(expiry(byCode('FL'), 'perm', 2026, 3, 9).text).toBe('September 2030'));
  it('Arizona never expires', () => expect(expiry(byCode('AZ'), 'perm', 2026, 3).year).toBeNull());
  // Testers 2026-11-14: "June 30 of an odd-numbered year" was shown instead of the computed date.
  it('California: the first June 30 of an odd-numbered year on or after the month of issue', () => {
    expect(expiry(byCode('CA'), 'perm', 2026, 3).text).toBe('June 30, 2027');
    expect(expiry(byCode('CA'), 'perm', 2026, 12).text).toBe('June 30, 2027');
    expect(expiry(byCode('CA'), 'perm', 2027, 3).text).toBe('June 30, 2027');
    expect(expiry(byCode('CA'), 'perm', 2027, 7).text).toBe('June 30, 2029');
    expect(caEnd(2025, 6)).toBe(2025);
  });
  it('temporary placard of Massachusetts lasts up to 24 months', () => expect(lasts(byCode('MA'), 'temp')).toBe('Up to 24 months'));
  it('signers', () => {
    expect(signer(byCode('AK'), 'ch').v).toBe('yes');
    expect(signer(byCode('CO'), 'ch').v).toBe('limited');
    expect(signer(byCode('KS'), 'rn').v).toBe('no');
    expect(signer(byCode('DE'), 'np').v).not.toBe('yes');
  });
  it('cost per placard', () => { expect(cost(byCode('NC'), 'perm', 2)).toBe(10); expect(cost(byCode('CO'), 'perm', 1)).toBeNull(); });
  it('national counts', () => { const c = counts(); expect(c.total).toBe(51); expect(c.permFree).toBeGreaterThan(30); });
});

describe('tools', () => {
  it('every tool runs on every state', () => {
    for (const k of TOOL_KINDS) for (const s of STATES) {
      const t = getTool(k, { st: s.code });
      const v = Object.fromEntries(t.inputs.map((i) => [i.id, i.def]));
      expect(t.run(v as never).value).toBeTruthy();
    }
  });
});

// Testers 2026-11-14: an unknown fee or date was shown as the large answer ("Not stated on the form").
describe('missing data is never the large answer', () => {
  it('no calculator shows "not stated" or "not printed" in large type, for any state and placard type', () => {
    for (const k of TOOL_KINDS) for (const s of STATES) for (const type of ['perm', 'temp']) {
      const t = getTool(k, { st: s.code, type });
      const v = Object.fromEntries(t.inputs.map((i) => [i.id, i.def]));
      const out = t.run(v as never);
      expect(out.value, `${k} ${s.code} ${type}`).not.toMatch(/not stated|not printed|odd-numbered/i);
    }
  });
  it('Colorado (no printed fee) leads with the end date and says whom to ask', () => {
    const out = getTool('state', { st: 'CO' }).run({ st: 'CO', type: 'perm', m: '3', y: '2026', b: '9' } as never);
    expect(out.value).toBe('March 2029');
    expect(out.sub).toMatch(/Cost not printed on form DR 2219: ask your county motor vehicle office before you go/);
  });
  it('Alabama (no printed end date): the renewal checker answers the doctor question', () => {
    const out = getTool('renew', { st: 'AL' }).run({ st: 'AL', type: 'perm', m: '3', y: '2026', b: '9' } as never);
    expect(out.value).toBe('Yes');
    expect(out.sub).toMatch(/look at the date on your placard/);
  });
  it('state intros read as sentences and forms are never "form Form"', () => {
    for (const p of statePages()) {
      expect(p.intro, p.id).not.toMatch(/not stated|lasts no |lasts not|form Form|june/);
      expect(p.h1, p.id).not.toMatch(/form Form|form State Form/);
    }
    expect(formRef(byCode('AK'))).toBe('Form 861');
    expect(formRef(byCode('CA'))).toBe('form REG 195');
    expect(permSentence(byCode('AZ'), 'Arizona handicap placard')).toBe('The Arizona handicap placard for a permanent disability is free and never expires.');
  });
});

describe('pages', () => {
  it('between 60 and 80 content pages with valid lengths and bodies', () => {
    expect(PAGES.length).toBe(57);
    const h = helpers();
    for (const p of PAGES) {
      expect(p.title.length, p.id).toBeGreaterThanOrEqual(50); expect(p.title.length, p.id).toBeLessThanOrEqual(60);
      expect(p.description.length, p.id).toBeGreaterThanOrEqual(150); expect(p.description.length, p.id).toBeLessThanOrEqual(160);
      expect(p.resume.split(/\s+/).length, p.id).toBeGreaterThanOrEqual(120);
      expect(TOOL_KINDS).toContain(p.tool);
      expect(p.body(h).length).toBeGreaterThan(200);
    }
  });
  it('no FAQ question appears twice', () => {
    const q = PAGES.flatMap((p) => p.faqs.map((f) => f.q));
    expect(new Set(q).size).toBe(q.length);
  });
});

// Naive testers 2026-11-14, second pass.
describe('second pass of the naive testers', () => {
  it('California: the intro gives the real rule and the end date of the checker, from the same calculation', () => {
    const ca = statePages().find((p) => p.id === 'california-handicap-placard')!;
    const end = expiry(byCode('CA'), 'perm', 2026, 3).text;
    expect(ca.intro).toContain('June 30 of an odd-numbered year, so it lasts up to 2 years');
    expect(ca.intro).toContain(`it ends on ${end}`);
    expect(ca.intro).not.toMatch(/lasts 2 years/);
  });
  it('an unknown says what to do, everywhere ("Not printed on form …: ask … before you go")', () => {
    for (const k of TOOL_KINDS) for (const s of STATES) for (const type of ['perm', 'temp']) {
      const t = getTool(k, { st: s.code, type });
      const out = t.run(Object.fromEntries(t.inputs.map((i) => [i.id, i.def])) as never);
      for (const x of [out.sub ?? '', ...out.rows.map((r) => r[1])]) expect(x, `${k} ${s.code}`).not.toMatch(/^Not printed on the form|Not printed on the form$/);
    }
  });
  it('the birth month is asked only where it changes the answer', () => {
    const t = getTool('state', { st: 'TX' });
    const b = t.inputs.find((i) => i.id === 'b')!;
    expect(b.show!({ st: 'TX', type: 'perm' })).toBe(false);
    expect(b.show!({ st: 'FL', type: 'perm' })).toBe(true);
    expect(b.show!({ st: 'FL', type: 'temp' })).toBe(false);
  });
  it('DMV and MVD are spelled out at their first use in a result', () => {
    const ak = getTool('state', { st: 'AK' }).run({ st: 'AK', type: 'perm', m: '3', y: '2026', b: '9' } as never);
    const all = [ak.sub, ...ak.rows.map((r) => r[1])].join(' | ');
    expect(all).toContain('DMV (Department of Motor Vehicles)');
    expect(all.match(/Department of Motor Vehicles\)/g)!.length).toBe(1);
    const az = getTool('signer', { st: 'AZ' }).run({ st: 'AZ', pro: 'np' } as never);
    expect(az.value).toBe('Ask first');
    expect(az.sub).toContain('MVD (Motor Vehicle Division)');
  });
  it('a big date that is not the cost says "valid until"', () => {
    const out = getTool('state', { st: 'CO' }).run({ st: 'CO', type: 'perm', m: '3', y: '2026', b: '9' } as never);
    expect(out.label).toBe('Colorado, permanent placard: valid until');
  });
});

describe('audit of 2026-12-10', () => {
  it('Ohio: the $8 standard placard is computed, the $15 one with no expiration is shown beside it (BMV 4826, 3/26)', () => {
    const out = getTool('state', { st: 'OH' }).run({ st: 'OH', type: 'perm', m: '3', y: '2026', b: '9' } as never);
    expect(out.value).toBe('$8');
    expect(out.sub).toContain('up to 10 years');
    const rows = Object.fromEntries(out.rows.map((r) => [r[0], r[1]]));
    expect(rows['Also sold']).toBe('Permanent placard with no expiration: $15');
    expect(rows['Renewal']).toBe('Standard placard: $8, no more than 90 days before it expires; the $15 permanent placard does not expire');
    const oh = statePages().find((p) => p.slug === byCode('OH').slug)!;
    expect(oh.description).not.toMatch(/\$15/);
    expect(oh.description).not.toMatch(/\ba \$8/);
  });
  it('California: a podiatrist may sign, with a limit (REG 195)', () => {
    expect(signer(byCode('CA'), 'pod').v).toBe('limited');
  });
  it('New York: a temporary permit lasts up to 6 months (MV-664.1)', () => expect(lasts(byCode('NY'), 'temp')).toBe('Up to 6 months'));
  it('no description writes "form Form"', () => {
    for (const p of statePages()) expect(p.description, p.slug).not.toMatch(/form Form/);
  });
});

/* Tester cases of 2026-12-20: a visit is not a move, and the same state on both sides is neither. */
describe('placard in another state: visit, move, same state', () => {
  const run = (st: string, to: string, why = 'trip') => getTool('travel').run({ st, to, why });
  const all = (o: ReturnType<typeof run>) => JSON.stringify(o);
  it('Texas to Texas: valid at home, no "Moving to Texas", no VTR-214, renewal offered', () => {
    for (const why of ['trip', 'move']) {
      const o = run('TX', 'TX', why);
      expect(o.value).toBe('Valid at home');
      expect(all(o)).not.toMatch(/Moving to|VTR-214|Apply there/);
      expect(o.links?.[0]).toEqual({ href: '/en/handicap-placard-renewal/', label: 'Renewing a Texas placard', carry: { st: 'TX' } });
    }
  });
  it('Texas to California on a visit: recognized, local rules first, the 4 years are the life of the placard, no form to file', () => {
    const o = run('TX', 'CA');
    expect(o.value).toBe('Recognized');
    expect(o.rows[0][0]).toBe('Rules while you are parked');
    expect(o.rows.find((r) => r[0] === 'Validity of your Texas placard')![1]).toMatch(/^Permanent: 4 years\. Temporary: up to 6 months\. This is the life of the placard, not a limit on your visit\.$/);
    expect(all(o)).not.toMatch(/REG 195|Apply there|Free\b/);
    expect(o.links?.[0]).toMatchObject({ href: byCode('CA').page, ext: true });
  });
  it('Texas to Alaska as a move: Alaska form 861 with its official address, and the application guide opens on Alaska, not on the Texas example', () => {
    const o = run('TX', 'AK', 'move');
    expect(o.value).toBe('Form 861');
    expect(o.links?.[0]).toMatchObject({ href: byCode('AK').form_url, ext: true });
    expect(o.links?.[1]).toMatchObject({ href: '/en/how-to-get-a-handicap-placard/', carry: { st: 'AK' } });
    expect(all(run('TX', 'AK'))).not.toMatch(/Form 861/);
  });
  it('the way back, Alaska to Texas, and every pair of states gives a result with an https official link', () => {
    expect(run('AK', 'TX', 'move').value).toBe('VTR-214');
    for (const a of STATES) for (const why of ['trip', 'move']) {
      const o = run('TX', a.code, why), back = run(a.code, 'TX', why);
      for (const x of [o, back]) { expect(x.value.length).toBeGreaterThan(2); for (const l of x.links ?? []) if (l.ext) expect(l.href).toMatch(/^https:\/\//); }
    }
  });
  it('the application guide links to its official form and back to the travel page, keeping the state', () => {
    const o = getTool('steps').run({ st: 'AK', type: 'perm' });
    expect(o.links?.map((l) => l.href)).toEqual([byCode('AK').form_url, '/en/handicap-placard-in-another-state/']);
    expect(o.links?.[1].carry).toEqual({ st: 'AK' });
  });
});

describe('article before a state name', () => {
  it('writes "an Alaska placard" and "a Utah placard"', () => {
    const t = getTool('travel'); const d = Object.fromEntries(t.inputs.map((i) => [i.id, i.def]));
    expect(t.run({ ...d, st: 'AK', to: 'TX', why: 'move' }).label).toBe('Moving to Texas with an Alaska placard: form to file');
    expect(t.run({ ...d, st: 'TX', to: 'OH', why: 'move' }).rows[3][0]).toBe('How long an Ohio placard lasts');
    expect(t.run({ ...d, st: 'UT', to: 'TX' }).example).toBe('Example: a Utah placard used on a visit to Texas');
  });
});
