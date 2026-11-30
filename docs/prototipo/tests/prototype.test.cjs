const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const context = vm.createContext({ structuredClone, console });
vm.runInContext(script, context);
const app = context.LineaCraft;
const example = () => {
  const state = app.createExample();
  // Keep the original V1 quote as a financial compatibility reference.
  const roomLighting = state.projects[0].environments[1].items[1];
  roomLighting.components = [];
  roomLighting.unitCostCents = 41340;
  return state;
};
const proposal = () => example().projects[0];
const plain = value => JSON.parse(JSON.stringify(value));
const legacyExample = (schema = 1) => {
  const state = schema === 1 ? example() : app.createExample();
  state.schemaVersion = schema;
  state.appVersion = schema === 1 ? "0.1.0" : "0.1.1";
  delete state.catalog;
  state.projects.forEach(project => project.environments.forEach(env => env.items.forEach(item => {
    delete item.unit;
    if (schema === 1) delete item.components;
    else item.components.forEach(part => { delete part.unit; });
  })));
  return state;
};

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
    s => { s.schemaVersion = 999; },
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

test("the corrected fresh example has per-room lighting components and no duplicated sensor", () => {
  const state = app.createExample(), p = state.projects[0];
  const lights = p.environments.map(env => env.items[1]);
  assert.deepEqual(plain(lights.map(item => item.unitCostCents)), [76530, 35340, 29490]);
  assert.deepEqual(plain(lights.map(item => item.components.map(part => part.quantity))), [[2, 2, 2, 5], [1, 1, 1, 2], [1, 1, 1, 1]]);
  const r = app.calculateProject(p);
  assert.equal(r.goodsCostCents, 9841360);
  assert.equal(r.listCents, 25756525);
  assert.equal(r.saleCents, 20605220);
  assert.equal(r.anticipationCents, 276313);
  assert.equal(r.contributionCents, 4473386);
  assert.doesNotThrow(() => app.validateState(state));
});

test("component and parent quantities flow through markup and discount exactly once", () => {
  const state = app.createExample(), p = state.projects[0];
  const item = p.environments[0].items[1], before = app.calculateProject(p);
  item.components[0].quantity = 3;
  item.unitCostCents = 82530;
  let r = app.calculateProject(p);
  assert.equal(r.goodsCostCents - before.goodsCostCents, 6000);
  assert.equal(r.saleCents - before.saleCents, 12000);
  assert.equal(r.environments[0].items[1].saleCents, 165060);
  assert.equal(r.environments[0].items.length, p.environments[0].items.length);
  item.quantity = 2;
  r = app.calculateProject(p);
  assert.equal(r.environments[0].items[1].costCents, 165060);
  assert.equal(r.environments[0].items[1].saleCents, 330120);
});

test("fractional and zero component quantities round each subtotal to cents", () => {
  const state = app.createExample(), item = state.projects[0].environments[0].items[1];
  item.components = [
    {id:"half-a", name:"A", unit:"un.", quantity:0.5, unitCostCents:1},
    {id:"half-b", name:"B", unit:"un.", quantity:0.5, unitCostCents:1},
    {id:"unused", name:"Sem uso", unit:"un.", quantity:0, unitCostCents:99999},
  ];
  item.unitCostCents = 2;
  assert.doesNotThrow(() => app.validateState(state));
  assert.equal(app.calculateProject(state.projects[0]).environments[0].items[1].costCents, 2);
});

test("legacy JSON conversion preserves all existing values, including closed sales", () => {
  const old = legacyExample();
  old.projects[0].status = "closed";
  old.projects[0].closedDate = "2026-11-30";
  const before = app.calculateProject(old.projects[0]);
  const migrated = app.parseJSON(JSON.stringify(old));
  const expected = structuredClone(old);
  expected.schemaVersion = app.createExample().schemaVersion;
  expected.appVersion = app.createExample().appVersion;
  expected.catalog = [];
  expected.projects.forEach(project => project.environments.forEach(env => env.items.forEach(item => { item.components = []; item.unit = ""; })));
  assert.deepEqual(plain(migrated), plain(expected));
  for (const [key, value] of Object.entries(before)) {
    if (typeof value === "number") assert.equal(app.calculateProject(migrated.projects[0])[key], value, key);
  }
  assert.equal(migrated.projects[0].environments[1].items[1].unitCostCents, 41340);
  assert.equal(migrated.projects[0].environments[1].items[1].components.length, 0);
  assert.deepEqual(plain(app.parseJSON(JSON.stringify(migrated))), plain(migrated));
});

test("component imports reject broken totals, invalid rows and malformed legacy data", () => {
  for (const edit of [
    item => { item.unitCostCents++; },
    item => { item.components[0].quantity = -1; },
    item => { item.components[0].quantity = "2"; },
    item => { item.components[0].unitCostCents = -100; },
    item => { item.components[1].id = item.components[0].id; },
    item => { item.components[0].extra = "unsupported"; },
    item => { delete item.components; },
    item => { item.components = Array.from({length:101}, (_, i) => ({id:"part-"+i, name:"Part", unit:"un.", quantity:0, unitCostCents:0})); },
  ]) {
    const state = app.createExample();
    edit(state.projects[0].environments[0].items[1]);
    assert.throws(() => app.parseJSON(JSON.stringify(state)), app.UserError);
  }
  const old = legacyExample();
  old.projects[0].environments[0].items[1].components = [];
  assert.throws(() => app.parseJSON(JSON.stringify(old)), app.UserError);
});

test("catalog copies are independent values for both direct items and components", () => {
  const state = app.createExample(), p = state.projects[0], entry = state.catalog[0];
  const direct = {...app.copyCatalogItem(entry, 2), supplierId:"light", components:[]};
  const component = app.copyCatalogItem(entry, 1);
  const before = app.calculateProject(p);
  p.environments[0].items.push(direct);
  const after = app.calculateProject(p);
  assert.equal(after.goodsCostCents - before.goodsCostCents, 12000);
  assert.equal(after.saleCents - before.saleCents, 24000);
  entry.name = "Sensor atualizado";
  entry.unit = "pacote";
  entry.unitCostCents = 99999;
  assert.equal(direct.name, "Sensor");
  assert.equal(direct.unit, "un.");
  assert.equal(direct.unitCostCents, 6000);
  assert.equal(component.unitCostCents, 6000);
  state.catalog = [];
  p.status = "closed";
  p.closedDate = "2026-11-30";
  assert.doesNotThrow(() => app.validateState(state));
  assert.equal(app.calculateProject(p).saleCents, after.saleCents);
  assert.equal(app.calculateProject(p).contributionCents, after.contributionCents);
});

test("format 2 import preserves compositions and costs without inventing units or catalog entries", () => {
  const old = legacyExample(2);
  old.projects[0].status = "closed";
  old.projects[0].closedDate = "2026-11-30";
  const before = app.calculateProject(old.projects[0]);
  const migrated = app.parseJSON(JSON.stringify(old));
  const expected = structuredClone(old);
  expected.schemaVersion = app.createExample().schemaVersion;
  expected.appVersion = app.createExample().appVersion;
  expected.catalog = [];
  expected.projects.forEach(project => project.environments.forEach(env => env.items.forEach(item => {
    item.unit = "";
    item.components.forEach(part => { part.unit = ""; });
  })));
  assert.deepEqual(plain(migrated), plain(expected));
  assert.equal(app.calculateProject(migrated.projects[0]).saleCents, before.saleCents);
  assert.equal(app.calculateProject(migrated.projects[0]).contributionCents, before.contributionCents);
  assert.equal(migrated.projects[0].environments[0].items[1].components.length, 4);
});

test("catalog and unit snapshots survive JSON round-trip", () => {
  const state = app.createExample();
  state.catalog.push({id:"glass-reference", name:"Espelho demonstrativo", category:"Vidros", unit:"m²", unitCostCents:113275});
  state.ui.registrationTab = "catalog";
  state.projects[0].environments[0].items[0].unit = "conjunto";
  assert.deepEqual(plain(app.parseJSON(JSON.stringify(state))), plain(state));
});

test("catalog import rejects invalid prices, units, duplicated IDs and recursive compositions", () => {
  for (const edit of [
    state => { state.catalog[0].unitCostCents = -1; },
    state => { state.catalog[0].unitCostCents = "60"; },
    state => { state.catalog[0].category = ""; },
    state => { state.catalog[0].unit = ""; },
    state => { state.catalog[1].id = state.catalog[0].id; },
    state => { state.catalog[0].components = []; },
    state => { delete state.catalog; },
    state => { state.projects[0].environments[0].items[0].unit = "x".repeat(41); },
  ]) {
    const state = app.createExample();
    edit(state);
    assert.throws(() => app.parseJSON(JSON.stringify(state)), app.UserError);
  }
});
