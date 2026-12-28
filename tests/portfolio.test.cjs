const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

const root = path.resolve(__dirname, "..");

function loadData(name) {
  const filename = path.join(root, "src", "data", name + ".ts");
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    fileName: filename,
  }).outputText;
  const loaded = new Module(filename, module);
  loaded.filename = filename;
  loaded.paths = module.paths;
  loaded._compile(output, filename);
  return loaded.exports;
}

function assertPublicAsset(asset) {
  assert.equal(typeof asset, "string");
  assert.ok(asset.startsWith("/"), "O caminho do asset deve começar em /");
  assert.ok(fs.existsSync(path.join(root, "public", asset.slice(1))), "Asset ausente: " + asset);
}

test("páginas principais estão disponíveis", () => {
  for (const route of ["projetos", "experiencia", "stack", "contato", "certificados"]) {
    const page = path.join(root, "src", "app", route, "page.tsx");
    assert.ok(fs.existsSync(page), "Página ausente: /" + route);
  }
  assert.ok(fs.existsSync(path.join(root, "src", "app", "projetos", "[slug]", "page.tsx")));
  assert.ok(fs.existsSync(path.join(root, "src", "app", "certificados", "[slug]", "page.tsx")));
});

test("navegação principal aponta para páginas existentes", () => {
  const { navigation } = loadData("content");
  assert.ok(Array.isArray(navigation) && navigation.length > 0);
  for (const item of navigation) {
    assert.match(item.href, /^\/[a-z-]+$/);
    assert.ok(item.label, "Item de navegação sem nome");
    assert.ok(fs.existsSync(path.join(root, "src", "app", item.href.slice(1), "page.tsx")), "Destino ausente: " + item.href);
  }
});

test("projetos têm slugs únicos, conteúdo e capas existentes", () => {
  const { projects } = loadData("projects");
  assert.ok(Array.isArray(projects) && projects.length > 0);
  const slugs = new Set();
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(project.slug), "Slug duplicado: " + project.slug);
    slugs.add(project.slug);
    assert.ok(project.title && project.tagline && project.description && project.problem && project.repoUrl);
    assert.ok(Array.isArray(project.stack) && project.stack.length > 0);
    assert.ok(project.technicalDecision && project.testing?.label && project.testing?.summary);
    assert.ok(["Parcial", "Pendente", "Não informado"].includes(project.testing.status));
    assertPublicAsset(project.cover);
    if (project.banner) assertPublicAsset(project.banner);
  }
});

test("stack está agrupada por domínio e currículo está disponível", () => {
  const { stack } = loadData("stack");
  assert.deepEqual(stack.map((item) => item.id), ["backend", "quality", "cloud"]);
  for (const item of stack) assert.ok(item.items.length > 0);
  const { profile } = loadData("profile");
  assertPublicAsset(profile.cvUrl);
});

test("apenas os três componentes interativos declaram use client", () => {
  const found = [];
  function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const filename = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(filename);
      else if (filename.endsWith(".tsx") && /^["']use client["'];/.test(fs.readFileSync(filename, "utf8"))) found.push(path.basename(filename));
    }
  }
  walk(path.join(root, "src"));
  assert.deepEqual(found.sort(), ["CopyEmailButton.tsx", "SpotlightCard.tsx", "ThemeToggle.tsx"]);
});

test("estados dos projetos correspondem aos filtros disponíveis", () => {
  const { projects } = loadData("projects");
  const supported = new Set(["Publicado", "Em desenvolvimento"]);
  for (const project of projects) assert.ok(supported.has(project.status), "Estado desconhecido: " + project.status);
});

test("favicon e monograma usam a mesma geometria", () => {
  const { monogramPath } = loadData("brand");
  const icon = fs.readFileSync(path.join(root, "src", "app", "icon.svg"), "utf8");
  assert.ok(icon.includes(`d="${monogramPath}"`));
});

function assertDate(value) {
  assert.match(value, /^\d{4}-\d{2}-\d{2}$/);
  const date = new Date(value + "T00:00:00Z");
  assert.ok(!Number.isNaN(date.getTime()), "Data inválida: " + value);
  assert.equal(date.toISOString().slice(0, 10), value);
}

test("certificações e cursos têm dados completos e comprovantes locais disponíveis", () => {
  const { certifications } = loadData("certifications");
  assert.ok(Array.isArray(certifications) && certifications.length > 0);
  const titles = new Set();
  const slugs = new Set();
  const images = new Set();
  for (const credential of certifications) {
    assert.ok(credential.title, "Credencial sem título");
    assert.ok(!titles.has(credential.title), "Credencial duplicada: " + credential.title);
    titles.add(credential.title);
    assert.match(credential.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(credential.slug), "Slug duplicado: " + credential.slug);
    slugs.add(credential.slug);
    assert.ok(credential.issuer, "Credencial sem emissor: " + credential.title);
    assert.ok(["professional", "course", "training"].includes(credential.kind));
    assert.ok(["cloud", "qa", "backend", "product"].includes(credential.category));
    assertDate(credential.issued);
    if (credential.expires) {
      assertDate(credential.expires);
      assert.ok(credential.expires >= credential.issued, "Validade anterior à emissão");
    }
    if (credential.hours !== undefined) assert.ok(credential.hours > 0);
    assertPublicAsset(credential.image);
    assert.ok(!images.has(credential.image), "Comprovante duplicado: " + credential.image);
    images.add(credential.image);
  }
  assert.ok(certifications.some((item) => item.kind === "professional"), "Certificação profissional ausente");
});

function loadClipboard() {
  const filename = path.join(root, "src", "lib", "clipboard.ts");
  const source = fs.readFileSync(filename, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const loaded = new Module(filename, module);
  loaded.filename = filename;
  loaded._compile(output, filename);
  return loaded.exports.copyText;
}

function clipboardDocument(copyResult = true) {
  const calls = [];
  const field = {
    style: {}, setAttribute() {},
    select() { calls.push("select"); },
    remove() { calls.push("remove"); },
  };
  const document = {
    activeElement: { focus() { calls.push("focus"); } },
    createElement() { return field; },
    body: { appendChild() { calls.push("append"); } },
    execCommand(command) { calls.push(command); return copyResult; },
  };
  return { document, field, calls };
}

test("cópia usa a API de clipboard quando disponível", async () => {
  const values = [];
  const { document, calls } = clipboardDocument();
  await loadClipboard()("teste@example.com", { document, clipboard: { async writeText(value) { values.push(value); } } });
  assert.deepEqual(values, ["teste@example.com"]);
  assert.deepEqual(calls, []);
});

test("cópia usa alternativa e restaura o foco quando a API falha", async () => {
  const { document, field, calls } = clipboardDocument();
  await loadClipboard()("teste@example.com", { document, clipboard: { async writeText() { throw new Error("indisponível"); } } });
  assert.equal(field.value, "teste@example.com");
  assert.deepEqual(calls, ["append", "select", "copy", "remove", "focus"]);
});

test("cópia informa falha e limpa o campo temporário", async () => {
  const { document, calls } = clipboardDocument(false);
  await assert.rejects(loadClipboard()("teste@example.com", { document }));
  assert.deepEqual(calls, ["append", "select", "copy", "remove", "focus"]);
});
