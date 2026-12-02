const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const ids = ["01", "02", "03", "04", "05", "06", "07", "09", "10", "11"];

for (const id of ids) {
  const file = path.join(root, "content", `clase-${id}.js`);
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  const content = sandbox.window.AEFE_CLASS_CONTENT[id];
  console.log(`\n=== ${id} · ${content.hero.title} ===`);
  console.log("meta:", JSON.stringify(content.hero.meta));
  console.log("practice:", content.practice.tp, "| excel:", content.practice.excel, "| guide:", content.practice.guide);
  console.log("sources:", content.sources.map(s => `${s.type}:${s.citation.slice(0, 60)}`).join(" || "));
  const sectionFormulas = (content.theory.sections || []).filter(s => s.formula).map(s => s.formula.expression);
  const slashFormulas = sectionFormulas.filter(f => / \/ /.test(f));
  if (slashFormulas.length) console.log("SECTION FORMULA SLASHES:", slashFormulas);
  const formulaSlashes = (content.formulas || []).filter(f => / \/ /.test(f.expression)).map(f => f.expression);
  if (formulaSlashes.length) console.log("FORMULA SLASHES:", formulaSlashes);
  const text = JSON.stringify(content);
  const suspicious = ["lorem", "TODO", "XXX", "mockup", "Clase 08", "RENDA"].filter(word => text.includes(word));
  if (suspicious.length) console.log("SUSPICIOUS:", suspicious);
}
