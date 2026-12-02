const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const contentDir = path.join(root, "content");
const ids = ["01", "02", "03", "04", "05", "06", "07", "09", "10", "11"];

const errors = [];
const warnings = [];
const summary = [];

function check(condition, message) {
  if (!condition) errors.push(message);
}

function loadContent(id) {
  const file = path.join(contentDir, `clase-${id}.js`);
  if (!fs.existsSync(file)) {
    errors.push(`Falta ${path.relative(root, file)}`);
    return null;
  }
  const code = fs.readFileSync(file, "utf8");
  const sandbox = { window: {} };
  try {
    vm.createContext(sandbox);
    vm.runInContext(code, sandbox, { filename: file });
  } catch (error) {
    errors.push(`${path.relative(root, file)}: error de sintaxis/ejecución: ${error.message}`);
    return null;
  }
  const content = sandbox.window.AEFE_CLASS_CONTENT && sandbox.window.AEFE_CLASS_CONTENT[id];
  if (!content) {
    errors.push(`${path.relative(root, file)}: no define window.AEFE_CLASS_CONTENT["${id}"]`);
    return null;
  }
  return content;
}

for (const id of ids) {
  const content = loadContent(id);
  if (!content) continue;

  const sections = content.theory && Array.isArray(content.theory.sections) ? content.theory.sections : [];
  const formulas = Array.isArray(content.formulas) ? content.formulas : [];
  const tools = Array.isArray(content.tools) ? content.tools : [];
  const questions = content.quiz && Array.isArray(content.quiz.questions) ? content.quiz.questions : [];
  const open = content.quiz && Array.isArray(content.quiz.open) ? content.quiz.open : [];
  const flashcards = content.review && Array.isArray(content.review.flashcards) ? content.review.flashcards : [];
  const plan = content.review && Array.isArray(content.review.plan) ? content.review.plan : [];
  const session = content.review && Array.isArray(content.review.session) ? content.review.session : [];
  const sources = Array.isArray(content.sources) ? content.sources : [];
  const glossary = Array.isArray(content.glossary) ? content.glossary : [];

  check(content.hero && content.hero.title, `${id}: falta hero.title`);
  check(content.hero && content.hero.question, `${id}: falta hero.question`);
  check(content.hero && content.hero.lead, `${id}: falta hero.lead`);
  check(sections.length >= 6 && sections.length <= 8, `${id}: teoría tiene ${sections.length} secciones (esperado 6–8)`);
  check(formulas.length + tools.length >= 4, `${id}: solo ${formulas.length + tools.length} fórmulas/herramientas (esperado 4–8)`);
  check(formulas.length + tools.length <= 8, `${id}: ${formulas.length + tools.length} fórmulas/herramientas (máximo 8)`);
  check(questions.length === 6, `${id}: quiz tiene ${questions.length} preguntas (esperado 6)`);
  check(open.length >= 2, `${id}: quiz tiene ${open.length} preguntas abiertas (esperado 2)`);
  check(flashcards.length === 8, `${id}: review tiene ${flashcards.length} flashcards (esperado 8)`);
  check(plan.length === 7, `${id}: plan tiene ${plan.length} días (esperado 7)`);
  check(session.length === 4, `${id}: sesión tiene ${session.length} bloques (esperado 4)`);
  check(glossary.length >= 4, `${id}: glosario tiene ${glossary.length} términos (esperado 4–6)`);
  check(content.railQuote && content.railQuote.text, `${id}: falta railQuote.text`);
  check(sources.length >= 4, `${id}: fuentes tiene ${sources.length} elementos (esperado 4–8)`);
  check(sources.some((source) => source.type === "material" && source.available && source.href), `${id}: falta material de clase con href`);
  check(sources.some((source) => source.type === "bibliography" && source.available === false), `${id}: falta bibliografía sin link`);

  const sectionIds = new Set();
  sections.forEach((section, index) => {
    const prefix = `${id}: sección ${index + 1}`;
    check(section.id, `${prefix} sin id`);
    check(section.title, `${prefix} sin title`);
    check(section.lead, `${prefix} sin lead`);
    check(section.html, `${prefix} sin html`);
    check(section.keyIdea, `${prefix} sin keyIdea`);
    check(section.pitfall, `${prefix} sin pitfall`);
    check(section.source, `${prefix} sin source`);
    if (section.id) {
      check(!sectionIds.has(section.id), `${id}: id de sección duplicado "${section.id}"`);
      sectionIds.add(section.id);
    }
    if (section.formula) {
      check(section.formula.expression, `${prefix} formula sin expression`);
      check(Array.isArray(section.formula.legend) && section.formula.legend.length > 0, `${prefix} formula sin legend`);
    }
  });

  formulas.forEach((formula, index) => {
    const prefix = `${id}: fórmula ${index + 1}`;
    check(formula.name, `${prefix} sin name`);
    check(formula.group, `${prefix} sin group`);
    check(formula.expression, `${prefix} sin expression`);
    check(Array.isArray(formula.variables) && formula.variables.length > 0, `${prefix} sin variables`);
    check(formula.measures, `${prefix} sin measures`);
    check(formula.reads, `${prefix} sin reads`);
    check(formula.theoryId && sectionIds.has(formula.theoryId), `${prefix} theoryId no coincide con una sección`);
    if (formula.expression && / \/ /.test(formula.expression)) warnings.push(`${prefix}: la expresión usa " / " en lugar de [frac:…]`);
  });

  tools.forEach((tool, index) => {
    const prefix = `${id}: herramienta ${index + 1}`;
    check(tool.name, `${prefix} sin name`);
    check(tool.group, `${prefix} sin group`);
    check(tool.description, `${prefix} sin description`);
    check(Array.isArray(tool.points) && tool.points.length > 0, `${prefix} sin points`);
  });

  questions.forEach((question, index) => {
    const prefix = `${id}: pregunta ${index + 1}`;
    check(question.q, `${prefix} sin enunciado`);
    check(Array.isArray(question.options) && question.options.length === 4, `${prefix} no tiene 4 opciones`);
    check(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4, `${prefix} correct inválido`);
    check(question.explanation, `${prefix} sin explicación`);
  });

  sources.forEach((source, index) => {
    const prefix = `${id}: fuente ${index + 1}`;
    check(source.type, `${prefix} sin type`);
    check(source.typeLabel, `${prefix} sin typeLabel`);
    check(source.citation, `${prefix} sin citation`);
    check(source.priority, `${prefix} sin priority`);
    check(source.contributes, `${prefix} sin contributes`);
    if (source.available) check(source.href, `${prefix} available sin href`);
    if (!source.available) check(!source.href, `${prefix} no disponible pero con href`);
  });

  summary.push({
    id,
    title: content.hero.title,
    sections: sections.length,
    formulas: formulas.length,
    tools: tools.length,
    questions: questions.length,
    flashcards: flashcards.length,
    sources: sources.length
  });
}

console.log("Resumen:");
summary.forEach((item) => {
  console.log(`  ${item.id} · ${item.title} | ${item.sections} secciones | ${item.formulas} fórmulas | ${item.tools} herramientas | ${item.questions} quiz | ${item.flashcards} flashcards | ${item.sources} fuentes`);
});

if (warnings.length) {
  console.log("\nAdvertencias:");
  warnings.forEach((warning) => console.log(`  - ${warning}`));
}

if (errors.length) {
  console.log("\nErrores:");
  errors.forEach((error) => console.log(`  - ${error}`));
  process.exitCode = 1;
} else {
  console.log("\nTodo OK.");
}
