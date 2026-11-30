const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "prototipo", "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const context = vm.createContext({ structuredClone, console });
vm.runInContext(script, context);
const app = context.LineaCraft;
const example = () => app.createExample();
const proposal = () => example().projects[0];
const plain = value => JSON.parse(JSON.stringify(value));

test("reproduces the reference sale with the approved anticipation formula", () => {
  const r = app.calculateProject(proposal());
  assert.equal(r.goodsCostCents, 9847360);
  assert.equal(r.materialsCents, 112500);
  assert.equal(r.expensesCents, 922500);
  assert.equal(r.listCents, 25771525);
  assert.equal(r.saleCents, 20617220);
  assert.equal(r.rtBaseCents, 19694720);
  assert.equal(r.rtCents, 1969472);
  assert.equal(r.commissionBaseCents, 17725248);
  assert.equal(r.sellerCents, 709010);
  assert.equal(r.checkerCents, 354505);
  assert.equal(r.taxCents, 2061722);
  assert.equal(r.anticipationCents, 277033);
  assert.equal(r.netReceiptCents, 20340187);
  assert.equal(r.contributionCents, 4475618);
});

test("changing discount preserves travel and consumables and adjusts the gross-up", () => {
  const p = proposal();
  p.discountPct = 15;
  const r = app.calculateProject(p);
  assert.equal(r.expensesCents, 922500);
  assert.equal(r.saleCents, 21848140);
  assert.equal(r.listCents, 25703694);
  assert.equal(r.environments.reduce((sum, env) => sum + env.expensesCents, 0), 922500);
});

test("a negotiated price distributes the same discount without reducing repasses", () => {
  const p = proposal();
  p.pricingMode = "price";
  p.negotiatedPriceCents = 21848140;
  const r = app.calculateProject(p);
  assert.equal(r.saleCents, 21848140);
  assert.equal(r.expensesCents, 922500);
  assert.ok(Math.abs(r.effectiveDiscountPct - 15) < 1e-9);
  assert.equal(r.environments.reduce((sum, env) => sum + env.saleCents, 0), r.saleCents);
});

test("consumables use proportional days per two-person team, not rounded weeks", () => {
  const p = proposal();
  p.environments.forEach((env, index) => { env.days = index === 0 ? 7 : 0; });
  p.expenses.travelCents = 0;
  assert.equal(app.calculateProject(p).materialsCents, 31500);
  p.expenses.teamCount = 2;
  assert.equal(app.calculateProject(p).materialsCents, 63000);
});

test("environment and installment rounding conserve every cent", () => {
  const r = app.calculateProject(proposal());
  assert.deepEqual(plain(r.environments.map(env => env.expensesCents)), [369000, 369000, 184500]);
  assert.equal(r.environments[0].items[0].saleCents, 4369000);
  assert.equal(r.environments.reduce((sum, env) => sum + env.items.reduce((n, item) => n + item.saleCents, 0), 0), r.saleCents);
  assert.equal(r.installments.reduce((sum, item) => sum + item.amountCents, 0), r.balanceCents);
  assert.deepEqual(plain(r.installments.map(item => item.amountCents)), [1539074, 1539073, 1539073]);
  assert.deepEqual(plain(r.installments.map(item => item.dueDate)), ["2026-12-30", "2027-01-29", "2027-02-28"]);
});

test("full payment on entry has no installments or anticipation", () => {
  const p = proposal();
  p.payment.entryCents = 20617220;
  p.payment.installmentCount = 0;
  const r = app.calculateProject(p);
  assert.equal(r.installments.length, 0);
  assert.equal(r.anticipationCents, 0);
  assert.equal(r.contributionCents, 4752651);
});

test("negative contribution is supported without an artificial minimum margin", () => {
  const s = example(), p = s.projects[0];
  p.pricingMode = "price";
  p.negotiatedPriceCents = 12000000;
  p.payment.entryCents = 0;
  p.payment.anticipate = false;
  assert.ok(app.calculateProject(p).contributionCents < 0);
  p.status = "closed";
  p.closedDate = "2026-11-30";
  assert.doesNotThrow(() => app.validateState(s));
});

test("monthly totals include only closed sales in their closing month", () => {
  const s = example();
  let r = app.monthlySummary(s, "2026-11");
  assert.equal(r.salesCents, 12900000);
  assert.equal(r.contributionCents, 2572000);
  assert.equal(r.fixedCents, 8000000);
  assert.equal(r.gapCents, 5428000);
  s.projects[0].status = "closed";
  s.projects[0].closedDate = "2026-12-01";
  assert.equal(app.monthlySummary(s, "2026-11").salesCents, r.salesCents);
  assert.equal(app.monthlySummary(s, "2026-12").salesCents, 20617220);
  s.projects[0].closedDate = "2026-11-30";
  r = app.monthlySummary(s, "2026-11");
  assert.equal(r.contributionCents, 7047618);
  assert.equal(r.gapCents, 952382);
});

test("supplier defaults do not reprice existing closed sales", () => {
  const s = example();
  const before = app.calculateProject(s.projects[1]);
  s.suppliers[0].markup = 4;
  assert.deepEqual(plain(app.calculateProject(s.projects[1])), plain(before));
});

test("no positive realized margin produces no fictional break-even estimate", () => {
  const s = example();
  const r = app.monthlySummary(s, "2026-10");
  assert.equal(r.marginPct, 0);
  assert.equal(r.breakEvenCents, null);
  assert.equal(r.gapCents, 8000000);
});

test("installments outside the supported calendar fail explicitly", () => {
  const p = proposal();
  p.payment.firstDueDate = "9999-12-31";
  p.payment.anticipate = false;
  assert.throws(() => app.calculateProject(p), /calendário/);
});

test("the complete state survives a JSON round-trip", () => {
  const s = example();
  s.projects[0].proposal.notes = "Observação com acentos: móveis e iluminação.";
  s.ui.view = "proposal";
  assert.deepEqual(plain(app.parseJSON(JSON.stringify(s))), plain(s));
});

test("invalid imports reject version, numeric strings, duplicate IDs and broken references", () => {
  for (const edit of [
    s => { s.schemaVersion = 2; },
    s => { s.projects[0].discountPct = "20"; },
    s => { s.clients[1].id = s.clients[0].id; },
    s => { s.projects[0].clientId = "missing"; },
    s => { s.projects[0].environments[0].items[0].supplierId = "missing"; },
    s => { s.projects[0].payment.firstDueDate = "2026-02-30"; },
    s => { s.projects[0].expenses.travelCents = -1; },
    s => { s.projects[0].unexpected = "do not silently discard"; },
  ]) {
    const s = example();
    edit(s);
    assert.throws(() => app.parseJSON(JSON.stringify(s)), app.UserError);
  }
  assert.throws(() => app.parseJSON('{"__proto__":{"polluted":true}}'), app.UserError);
  assert.throws(() => app.parseJSON("{broken"), app.UserError);
  assert.throws(() => app.parseJSON(" ".repeat(5 * 1024 * 1024 + 1)), app.UserError);
});

test("financial contradictions fail explicitly rather than fabricating values", () => {
  const p = proposal();
  p.payment.entryCents = 999999999;
  assert.throws(() => app.calculateProject(p), /entrada/i);
  p.payment.entryCents = 0;
  p.discountPct = 100;
  assert.throws(() => app.calculateProject(p), /desconto/i);
  p.discountPct = 20;
  p.payment.monthlyRatePct = 100;
  assert.throws(() => app.calculateProject(p), /antecipação/i);
  p.payment.monthlyRatePct = 3;
  p.environments.forEach(env => { env.days = 0; });
  assert.throws(() => app.calculateProject(p), /dias/i);
});
