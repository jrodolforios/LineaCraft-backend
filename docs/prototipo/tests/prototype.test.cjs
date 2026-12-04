const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const context = vm.createContext({ structuredClone, console, TextEncoder });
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
  if (schema < 3) delete state.catalog;
  state.projects.forEach(project => project.environments.forEach(env => env.items.forEach(item => {
    if (schema < 3) delete item.unit;
    if (schema === 1) delete item.components;
    else if (schema < 3) item.components.forEach(part => { delete part.unit; });
  })));
  state.projects.forEach(project => {
    if (schema<4) delete project.expenses.travelPlan;
    delete project.futurePricing;delete project.targetBaseCents;
  });
  state.suppliers.forEach(supplier=>{delete supplier.costRole;});
  return state;
};
const addFutureFields=state=>{
  state.suppliers.forEach(supplier=>{supplier.costRole="unspecified";});
  state.projects.forEach(project=>{project.futurePricing={scenario:null,appliedScenario:null};project.targetBaseCents=0;});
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
  assert.equal(r.resultCents, -5428000);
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
  expected.projects.forEach(project => { project.expenses.travelPlan = null; });
  addFutureFields(expected);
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
  expected.projects.forEach(project => { project.expenses.travelPlan = null; });
  addFutureFields(expected);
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

test("Brazilian monetary editing preserves cent amounts and accepts ungrouped values", () => {
  for (const [input, cents] of [
    ["210.000,00", 21000000],
    ["155.000,00", 15500000],
    ["210000", 21000000],
    ["210.000", 21000000],
    ["210000,5", 21000050],
    ["210000.50", 21000050],
    ["R$\u00a01.234,56", 123456],
    ["68.40", 6840],
    ["0,01", 1],
    ["0", 0],
    ["1.000.000.000,00", 100000000000],
  ]) {
    assert.equal(app.parseMoneyInput(input), cents, input);
    assert.equal(app.parseMoneyInput(app.moneyInputValue(cents)), cents, input);
  }
  assert.equal(app.moneyInputValue(21000000), "210.000,00");
  assert.equal(app.moneyInputValue(15500000), "155.000,00");
});

test("invalid monetary editing is rejected instead of losing cents or misreading separators", () => {
  for (const input of ["", " ", "-1,00", "+1,00", "1e3", "Infinity", "1,234", "0.001", "1.23.456,78", "1,234.56", "1 000,00", "1234.567,89", "R$ R$ 1,00", "1.000.000.000,01"]) {
    assert.throws(() => app.parseMoneyInput(input), app.UserError, input);
  }
});

test("monthly result distinguishes missing coverage, exact break-even and a one-cent surplus", () => {
  const state = app.createExample();
  state.settings.fixedCosts = [{id:"threshold", name:"Custos mensais", amountCents:2572001}];
  let r = app.monthlySummary(state, "2026-11");
  assert.equal(r.resultCents, -1);
  assert.equal(r.gapCents, 1);
  state.settings.fixedCosts[0].amountCents--;
  r = app.monthlySummary(state, "2026-11");
  assert.equal(r.resultCents, 0);
  assert.equal(r.gapCents, 0);
  assert.equal(r.surplusCents, 0);
  state.settings.fixedCosts[0].amountCents--;
  r = app.monthlySummary(state, "2026-11");
  assert.equal(r.resultCents, 1);
  assert.equal(r.surplusCents, 1);
  assert.equal(r.salesCents, 12900000);
  assert.equal(r.contributionCents, 2572000);
  assert.equal(r.marginPct, 2572000 / 12900000 * 100);
});

function workingFile(initial = "") {
  const file = {text:initial, writes:[], active:0};
  file.handle = {
    name:"work.json",
    async getFile() { const text = file.text; return {text:async () => text}; },
    async createWritable() {
      assert.equal(file.active, 0, "writes must be serialized");
      file.active++;
      let staged;
      return {
        async write(text) { staged = text; },
        async close() { file.text = staged; file.writes.push(staged); file.active--; },
        async abort() { file.active = 0; },
      };
    },
  };
  return file;
}

test("automatic file writes are serialized and capture each applied snapshot", async () => {
  const file = workingFile();
  const writer = new app.WorkingFileWriter(file.handle, "");
  const state = app.createExample();
  state.projects[0].name = "Primeira alteração";
  const first = writer.save(state);
  state.projects[0].name = "Segunda alteração";
  const second = writer.save(state);
  state.projects[0].name = "Ainda não solicitada";
  await Promise.all([first, second]);
  assert.equal(file.writes.length, 2);
  assert.equal(JSON.parse(file.writes[0]).projects[0].name, "Primeira alteração");
  assert.equal(JSON.parse(file.text).projects[0].name, "Segunda alteração");
  assert.equal(writer.savedSnapshot, JSON.stringify(JSON.parse(file.text)));
});

test("external file changes stop automatic writes without replacing the external data", async () => {
  const file = workingFile("original");
  const writer = new app.WorkingFileWriter(file.handle, "original");
  file.text = "alteração externa";
  await assert.rejects(writer.save(app.createExample()), /alterado fora desta aba/);
  assert.equal(file.text, "alteração externa");
  assert.equal(file.writes.length, 0);
  assert.equal(writer.savedSnapshot, null);
});

test("write permission failures pause all queued writes until an explicit retry", async () => {
  const file = workingFile("original");
  const denied = new Error("Permission denied");
  denied.name = "NotAllowedError";
  let attempts = 0;
  const create = file.handle.createWritable;
  file.handle.createWritable = async () => { attempts++; throw denied; };
  const writer = new app.WorkingFileWriter(file.handle, "original");
  const results = await Promise.allSettled([writer.save(app.createExample()), writer.save(app.createExample())]);
  assert.ok(results.every(result => result.status === "rejected"));
  assert.equal(attempts, 1);
  assert.equal(file.text, "original");
  assert.equal(writer.savedSnapshot, null);
  file.handle.createWritable = create;
  writer.failure = null;
  await writer.save(app.createExample());
  assert.equal(file.writes.length, 1);
});

test("a lost close acknowledgement never causes a blind rewrite", async () => {
  const file = workingFile("original");
  const create = file.handle.createWritable;
  file.handle.createWritable = async () => {
    const stream = await create();
    return {...stream, async close() { await stream.close(); throw new Error("Lost acknowledgement"); }};
  };
  const writer = new app.WorkingFileWriter(file.handle, "original");
  const first = app.createExample();
  first.projects[0].name = "Gravação de resultado incerto";
  await assert.rejects(writer.save(first), /Lost acknowledgement/);
  assert.equal(writer.savedSnapshot, null);
  file.handle.createWritable = create;
  writer.failure = null;
  const next = app.createExample();
  next.projects[0].name = "Não sobrescrever";
  await assert.rejects(writer.save(next), /alterado fora desta aba/);
  assert.equal(JSON.parse(file.text).projects[0].name, "Gravação de resultado incerto");
  assert.equal(file.writes.length, 1);
});

test("two locked writers cannot overwrite each other's stale snapshot", async () => {
  const file = workingFile("original");
  let tail = Promise.resolve();
  const lock = operation => { const task = tail.then(operation); tail = task.catch(() => {}); return task; };
  const a = new app.WorkingFileWriter(file.handle, "original", lock);
  const b = new app.WorkingFileWriter(file.handle, "original", lock);
  const first = app.createExample(), second = app.createExample();
  first.projects[0].name = "A";
  second.projects[0].name = "B";
  const results = await Promise.allSettled([a.save(first), b.save(second)]);
  assert.equal(results[0].status, "fulfilled");
  assert.equal(results[1].status, "rejected");
  assert.equal(JSON.parse(file.text).projects[0].name, "A");
  assert.equal(file.writes.length, 1);
});

test("the automatic file serializer enforces UTF-8 size before touching the file", () => {
  const state = app.createExample();
  state.projects[0].environments[0].items = Array.from({length:200}, (_, index) => ({
    id:"large-item-"+index, name:"Material", unit:"un.", supplierId:"light", quantity:1, unitCostCents:100,
    components:Array.from({length:100}, (_, part) => ({id:"part-"+part, name:"á".repeat(160), unit:"un.", quantity:1, unitCostCents:1})),
  }));
  assert.throws(() => app.serializeWorkingState(state), /5 MB/);
});

const travelPlan = (days = 3, people = 1) => ({
  rates:{lunchCents:3000, dinnerCents:3000, compensationCents:2400},
  vehicles:[],
  periods:[{id:"period-1", name:"Montagem fora", days, people, hotelNightCents:9000}],
});
const truck = trips => ({id:"truck", name:"Caminhão", mode:"fuel", trips, roundTripKm:300, kmPerLiter:6.2, fuelPriceCents:606, estimateCents:0});

test("a same-day trip charges only lunch, without dinner, hotel or compensation", () => {
  const r = app.calculateTravelPlan(travelPlan(1));
  assert.equal(r.lunchCents, 3000);
  assert.equal(r.dinnerCents, 0);
  assert.equal(r.hotelCents, 0);
  assert.equal(r.compensationCents, 0);
  assert.equal(r.totalCents, 3000);
});

test("overnight trips compensate the return working day but only charge actual nights", () => {
  let r = app.calculateTravelPlan(travelPlan(3));
  assert.equal(r.periods[0].nights, 2);
  assert.equal(r.lunchCents, 9000);
  assert.equal(r.dinnerCents, 6000);
  assert.equal(r.compensationCents, 7200);
  assert.equal(r.hotelCents, 18000);
  assert.equal(r.totalCents, 40200);
  r = app.calculateTravelPlan(travelPlan(5));
  assert.equal(r.periods[0].nights, 4);
  assert.equal(r.compensationCents, 12000);
  assert.equal(r.totalCents, 75000);
});

test("precise fuel and estimated vehicle costs are summed without double-counting", () => {
  const plan = travelPlan();
  plan.vehicles = [truck(1), {id:"car", name:"Carro", mode:"estimate", trips:2, roundTripKm:0, kmPerLiter:0, fuelPriceCents:0, estimateCents:20000}];
  const r = app.calculateTravelPlan(plan);
  assert.equal(r.vehicles[0].costCents, 29323);
  assert.equal(r.vehicles[1].costCents, 40000);
  assert.equal(r.transportCents, 69323);
  assert.equal(r.totalCents, 109523);
  plan.vehicles = [truck(2)];
  assert.equal(app.calculateTravelPlan(plan).transportCents, 58645);
});

test("people can vary by period and repeated day trips are not treated as an overnight stay", () => {
  const plan = travelPlan(5, 6);
  plan.periods.push({...plan.periods[0], id:"period-2", people:4});
  assert.equal(app.calculateTravelPlan(plan).totalCents, 750000);
  plan.periods = Array.from({length:3}, (_, i) => ({...plan.periods[0], id:"day-"+i, people:1, days:1}));
  const r = app.calculateTravelPlan(plan);
  assert.equal(r.totalCents, 9000);
  assert.equal(r.compensationCents, 0);
  assert.equal(r.hotelCents, 0);
});

test("travel composition replaces the manual total and participates in the existing protected allocation", () => {
  const state = app.createExample(), p = state.projects[0], before = app.calculateProject(p);
  p.expenses.travelPlan = travelPlan();
  p.expenses.travelPlan.vehicles = [truck(1), {id:"car", name:"Carro", mode:"estimate", trips:2, roundTripKm:0, kmPerLiter:0, fuelPriceCents:0, estimateCents:20000}];
  p.expenses.travelCents = app.calculateTravelPlan(p.expenses.travelPlan).totalCents;
  const r = app.calculateProject(p);
  assert.equal(r.saleCents - before.saleCents, p.expenses.travelCents - before.travelCents);
  assert.equal(r.expensesCents, 222023);
  assert.deepEqual(plain(r.environments.map(env => env.expensesCents)), [88809, 88809, 44405]);
  assert.doesNotThrow(() => app.validateState(state));
  assert.deepEqual(plain(app.parseJSON(JSON.stringify(state))), plain(state));
});

test("the integrated pricing rows conserve direct costs and protected gross-up totals", () => {
  const p = proposal();
  for (const discount of [0, 15, 20, 33.33]) {
    p.discountPct = discount;
    const r = app.calculateProject(p), rows = app.pricingRows(p, r);
    assert.equal(rows.reduce((sum, row) => sum + row.costCents, 0), r.goodsCostCents + r.expensesCents);
    assert.equal(rows.reduce((sum, row) => sum + row.baseCents, 0), r.listCents);
    assert.ok(Math.abs(rows.reduce((sum, row) => sum + row.costSharePct, 0) - 100) < 1e-8);
    assert.ok(Math.abs(rows.reduce((sum, row) => sum + row.baseSharePct, 0) - 100) < 1e-8);
  }
});

test("supplier aggregation preserves per-item rounding instead of repricing the group", () => {
  const p = proposal(), env = p.environments[0];
  env.items = [0, 1].map(i => ({id:"tiny-"+i, name:"Peça", unit:"un.", supplierId:"furniture", quantity:1, unitCostCents:1, components:[]}));
  p.environments = [env]; p.discountPct = 0; p.expenses.travelCents = 0; p.expenses.weeklyMaterialsCents = 0; p.payment.entryCents = 0; p.payment.anticipate = false;
  const r = app.calculateProject(p), row = app.pricingRows(p, r)[0];
  assert.equal(row.costCents, 2);
  assert.equal(row.baseCents, 6);
});

test("format 3 migration preserves a closed sale and manual travel without inventing a composition", () => {
  const old = legacyExample(3);
  old.appVersion = "0.1.4"; old.projects[0].status = "closed"; old.projects[0].closedDate = "2026-11-30";
  const before = app.calculateProject(old.projects[0]), migrated = app.parseJSON(JSON.stringify(old));
  const expected = structuredClone(old);
  expected.schemaVersion = app.createExample().schemaVersion; expected.appVersion = app.createExample().appVersion;
  expected.projects.forEach(p => { p.expenses.travelPlan = null; });
  addFutureFields(expected);
  assert.deepEqual(plain(migrated), plain(expected));
  assert.equal(migrated.projects[0].expenses.travelCents, 810000);
  assert.equal(app.calculateProject(migrated.projects[0]).contributionCents, before.contributionCents);
});

test("travel JSON rejects inconsistent totals, invalid periods and malformed vehicle calculations", () => {
  for (const edit of [
    p => { p.expenses.travelCents++; },
    p => { p.expenses.travelPlan.periods[0].days = 0; },
    p => { p.expenses.travelPlan.periods[0].days = 1.5; },
    p => { p.expenses.travelPlan.periods[0].people = "2"; },
    p => { p.expenses.travelPlan.rates.compensationCents = -1; },
    p => { p.expenses.travelPlan.vehicles[0].kmPerLiter = 0; },
    p => { p.expenses.travelPlan.vehicles[0].roundTripKm = 0; },
    p => { p.expenses.travelPlan.vehicles[0].fuelPriceCents = 0; },
    p => { p.expenses.travelPlan.vehicles[0].mode = "both"; },
    p => { p.expenses.travelPlan.periods.push({...p.expenses.travelPlan.periods[0]}); },
    p => { p.expenses.travelPlan.extra = "unsupported"; },
    p => { delete p.expenses.travelPlan; },
  ]) {
    const state = app.createExample(), p = state.projects[0];
    p.expenses.travelPlan = travelPlan(); p.expenses.travelPlan.vehicles = [truck(1)];
    p.expenses.travelCents = app.calculateTravelPlan(p.expenses.travelPlan).totalCents;
    edit(p);
    assert.throws(() => app.parseJSON(JSON.stringify(state)), app.UserError);
  }
});

const futureScenario=changes=>({supplierId:"furniture",increasePct:5,source:"announced",deadlineDate:"2027-01-10",orderDate:"2027-01-11",...changes});

test("announced joinery increases start after the supplier cutoff, not on it", () => {
  const p=app.createExample().projects[0],original=app.calculateProject(p);
  p.futurePricing.scenario=futureScenario();
  assert.equal(app.calculateProject(p).goodsCostCents,original.goodsCostCents);
  p.futurePricing.appliedScenario=futureScenario({orderDate:"2027-01-10"});
  assert.equal(app.calculateProject(p).goodsCostCents,original.goodsCostCents);
  p.futurePricing.appliedScenario=futureScenario();
  const projected=app.calculateProject(p);
  assert.equal(projected.goodsCostCents-original.goodsCostCents,385000);
  assert.equal(projected.environments[0].items[0].originalCostCents,2000000);
  assert.equal(projected.environments[0].items[0].costCents,2100000);
  assert.equal(projected.environments[0].items[1].costCents,original.environments[0].items[1].costCents);
  assert.equal(projected.expensesCents,original.expensesCents);
  assert.equal(p.environments[0].items[0].unitCostCents,2000000);
});

test("an applied scenario is a copy and is never compounded over original purchase costs", () => {
  const p=app.createExample().projects[0];
  p.futurePricing.scenario=futureScenario({source:"estimated",deadlineDate:"",increasePct:10});
  p.futurePricing.appliedScenario=structuredClone(p.futurePricing.scenario);
  const before=app.calculateProject(p);
  p.futurePricing.scenario.increasePct=20;
  assert.deepEqual(plain(app.calculateProject(p)),plain(before));
  assert.equal(app.calculateProject(p).environments[0].items[0].costCents,2200000);
  assert.equal(app.calculateProject(p).environments[0].items[0].costCents,2200000);
});

test("suggested base meets 33 percent before discount using projected costs and actual sale expenses", () => {
  const p=app.createExample().projects[0],snapshot=JSON.stringify(p),scenario=futureScenario();
  const suggestion=app.suggestTargetPrice(p,scenario);
  assert.ok(suggestion.result.marginPct>=33);
  assert.ok(suggestion.result.marginPct-33<0.001);
  assert.equal(suggestion.result.goodsCostCents,10226360);
  assert.ok(suggestion.result.taxCents>0 && suggestion.result.rtCents>0 && suggestion.result.anticipationCents>0);
  assert.equal(JSON.stringify(p),snapshot);
  p.futurePricing.scenario=scenario;p.futurePricing.appliedScenario=structuredClone(scenario);
  p.targetBaseCents=suggestion.priceCents;p.pricingMode="target";p.discountPct=0;
  const beforeDiscount=app.calculateProject(p);
  assert.equal(beforeDiscount.saleCents,suggestion.priceCents);
  assert.equal(beforeDiscount.contributionCents,suggestion.result.contributionCents);
  p.discountPct=20;
  const discounted=app.calculateProject(p);
  assert.ok(discounted.marginPct<33);
  assert.equal(discounted.expensesCents,beforeDiscount.expensesCents);
  assert.equal(discounted.environments.reduce((sum,env)=>sum+env.saleCents,0),discounted.saleCents);
  assert.equal(discounted.environments.flatMap(env=>env.items).reduce((sum,item)=>sum+item.listCents,0),discounted.listCents);
});

test("the target example projects 5 percent once and uses cents after rounding", () => {
  const p=app.createExample().projects[0];
  p.environments=[{id:"future-env",name:"Marcenaria",days:0,items:[{id:"future-item",name:"Marcenaria",unit:"un.",supplierId:"furniture",quantity:1,unitCostCents:3192240,components:[]}]}];
  p.expenses.weeklyMaterialsCents=0;p.expenses.travelCents=0;
  p.rates={rtPct:0,salesPct:0,checkerPct:0,taxPct:0};p.payment.entryCents=0;p.payment.anticipate=false;
  const suggestion=app.suggestTargetPrice(p,futureScenario());
  assert.equal(suggestion.result.goodsCostCents,3351852);
  assert.equal(suggestion.priceCents,5002765);
  assert.ok(suggestion.result.marginPct>=33);
});

test("impossible targets and closed sales are rejected explicitly", () => {
  const p=app.createExample().projects[0];
  p.payment.entryCents=0;p.rates.taxPct=60;
  assert.throws(()=>app.suggestTargetPrice(p,null),/não é viável/);
  p.rates.taxPct=10;p.payment.installmentCount=0;p.payment.entryCents=0;
  assert.throws(()=>app.suggestTargetPrice(p,null),/parcelas/);
  p.status="closed";
  assert.throws(()=>app.suggestTargetPrice(p,null),/propostas em negociação/);
});

test("new-project defaults use 2.8 and 2.0 but existing demonstration indices remain intact", () => {
  const state=app.createExample();
  assert.equal(state.suppliers[0].markup,2.8);
  assert.ok(state.suppliers.slice(1).every(s=>s.markup===2));
  const newProject=app.newProject(state,"Nova proposta",state.clients[0].id);
  assert.equal(newProject.supplierMarkups[0].markup,2.8);
  assert.ok(newProject.supplierMarkups.slice(1).every(s=>s.markup===2));
  assert.ok(state.projects[0].supplierMarkups.every(s=>s.markup===2.5));
});

test("format 4 migration preserves every financial value and does not classify suppliers by name", () => {
  const old=legacyExample(4);
  old.appVersion="0.1.6";old.projects[0].status="closed";old.projects[0].closedDate="2026-11-30";
  const expected=structuredClone(old);
  expected.schemaVersion=5;expected.appVersion=app.createExample().appVersion;addFutureFields(expected);
  const migrated=app.parseJSON(JSON.stringify(old));
  assert.deepEqual(plain(migrated),plain(expected));
  assert.equal(app.calculateProject(migrated.projects[0]).contributionCents,app.calculateProject(old.projects[0]).contributionCents);
  assert.ok(migrated.suppliers.every(s=>s.costRole==="unspecified"));
});

test("remaining sales forecast uses weighted realized margin and exposes unavailable cases", () => {
  const state=app.createExample();
  const result=app.monthlySummary(state,"2026-11");
  assert.equal(result.remainingSalesCents,27224417);
  assert.ok(Math.abs(result.remainingSalesCents*result.marginPct/100-result.gapCents)<1);
  assert.equal(app.monthlySummary(state,"2026-10").remainingSalesCents,null);
  state.settings.fixedCosts=[{id:"zero-cost",name:"Custos",amountCents:100}];
  assert.equal(app.monthlySummary(state,"2026-11").remainingSalesCents,0);
  const closed=state.projects[1];state.projects=[closed];closed.environments[0].items[0].unitCostCents=8000000;
  state.settings.fixedCosts[0].amountCents=8000000;
  assert.equal(app.monthlySummary(state,"2026-11").remainingSalesCents,null);
});

test("future scenarios and target base survive JSON but malformed data is rejected", () => {
  const state=app.createExample(),p=state.projects[0],scenario=futureScenario();
  p.futurePricing.scenario=scenario;p.futurePricing.appliedScenario=structuredClone(scenario);
  p.targetBaseCents=app.suggestTargetPrice(p,scenario).priceCents;p.pricingMode="target";
  assert.deepEqual(plain(app.parseJSON(JSON.stringify(state))),plain(state));
  for(const edit of [
    p=>{p.futurePricing.scenario.supplierId="light";},
    p=>{p.futurePricing.scenario.deadlineDate="";},
    p=>{p.futurePricing.scenario.orderDate="2027-02-30";},
    p=>{p.futurePricing.scenario.increasePct=-1;},
    p=>{p.targetBaseCents=0;},
  ]) {
    const edited=structuredClone(state);edit(edited.projects[0]);
    assert.throws(()=>app.parseJSON(JSON.stringify(edited)),app.UserError);
  }
});

test("target suggestions handle no anticipation, zero RT and rounded installment expenses", () => {
  for(const [rtPct,anticipate,count] of [[0,false,3],[10,true,5],[20,true,12]]) {
    const p=app.createExample().projects[0];
    p.rates.rtPct=rtPct;p.payment.anticipate=anticipate;p.payment.installmentCount=count;
    p.payment.entryCents=1234567;p.payment.monthlyRatePct=1;p.payment.intervalDays=15;
    const suggestion=app.suggestTargetPrice(p,futureScenario({source:"estimated",deadlineDate:"",increasePct:7.25}));
    assert.ok(suggestion.result.marginPct>=33);
    assert.ok(suggestion.result.marginPct-33<0.001);
    assert.equal(suggestion.result.installments.reduce((sum,line)=>sum+line.amountCents,0),suggestion.result.balanceCents);
  }
});

test("a forecast beyond the supported monetary interval has an explicit reason", () => {
  const state=app.createExample(),p=state.projects[1];
  p.environments[0].items[0].unitCostCents=3207799;
  state.projects=[p];state.settings.fixedCosts=[{id:"large",name:"Custos",amountCents:100000000000}];
  const result=app.monthlySummary(state,"2026-11");
  assert.equal(result.contributionCents,1);
  assert.equal(result.remainingSalesCents,null);
  assert.match(result.forecastUnavailableReason,/excede o limite/);
});
