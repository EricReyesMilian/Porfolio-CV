#!/usr/bin/env node
/**
 * Aplica sobre tu proyecto real los cambios de claude-portfolio-actualizado.zip:
 *   - línea de la trayectoria calculada con los marcadores reales
 *   - hitos ordenados cronológicamente
 *   - logos de tecnologías flotando en "De la idea al código"
 *
 * Uso (desde cualquier carpeta):
 *   node aplicar-cambios.mjs <ruta-del-proyecto-real> [<ruta-del-zip-descomprimido>]
 *
 * Si no indicas la segunda ruta, se usa la carpeta donde está este script,
 * así que lo más simple es copiarlo dentro de la carpeta descomprimida.
 *
 * Antes de tocar nada guarda una copia de cada archivo en
 * <proyecto-real>/.backup-antes-de-cambios/ y se puede ejecutar varias veces:
 * lo que ya está aplicado se omite.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const [realArg, sourceArg] = process.argv.slice(2);

if (!realArg) {
  console.error(
    "Uso: node aplicar-cambios.mjs <ruta-del-proyecto-real> [<ruta-del-zip-descomprimido>]",
  );
  process.exit(1);
}

const realRoot = path.resolve(realArg);
const sourceRoot = path.resolve(sourceArg ?? here);

const files = {
  app: "src/App.tsx",
  css: "src/styles.css",
  content: "src/data/content.ts",
  pathLib: "src/timelinePath.ts",
  icons: "src/data/techIcons.ts",
};

for (const root of [realRoot, sourceRoot]) {
  if (!fs.existsSync(path.join(root, files.app))) {
    console.error(`No encuentro ${files.app} en ${root}. Revisa la ruta.`);
    process.exit(1);
  }
}
if (realRoot === sourceRoot) {
  console.error("La carpeta de origen y la del proyecto real son la misma.");
  process.exit(1);
}

const results = [];
const note = (status, label) => results.push(`${status}  ${label}`);

/* ---------- utilidades ---------- */
const abs = (root, rel) => path.join(root, rel);

/** Lee el archivo con saltos de línea \n y recuerda si el original usaba \r\n. */
function readFile(root, rel) {
  const raw = fs.readFileSync(abs(root, rel), "utf8");
  return { text: raw.replace(/\r\n/g, "\n"), crlf: raw.includes("\r\n") };
}

const backedUp = new Set();
function backup(rel) {
  if (backedUp.has(rel)) return;
  backedUp.add(rel);
  const from = abs(realRoot, rel);
  if (!fs.existsSync(from)) return;
  const to = abs(realRoot, path.join(".backup-antes-de-cambios", rel));
  if (fs.existsSync(to)) return;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function writeFile(rel, text, crlf) {
  backup(rel);
  fs.mkdirSync(path.dirname(abs(realRoot, rel)), { recursive: true });
  fs.writeFileSync(abs(realRoot, rel), crlf ? text.replace(/\n/g, "\r\n") : text);
}

/** Reemplaza [desde startMarker, hasta endMarker) por el trozo equivalente del origen. */
function replaceRegion(real, source, { realStart, sourceStart, end }) {
  const rs = real.indexOf(realStart);
  const re = rs < 0 ? -1 : real.indexOf(end, rs);
  const ss = source.indexOf(sourceStart);
  const se = ss < 0 ? -1 : source.indexOf(end, ss);
  if (rs < 0 || re < 0 || ss < 0 || se < 0) return null;
  return real.slice(0, rs) + source.slice(ss, se) + real.slice(re);
}

/* ---------- archivos nuevos ---------- */
for (const rel of [files.pathLib, files.icons]) {
  const source = readFile(sourceRoot, rel);
  const target = abs(realRoot, rel);
  const same =
    fs.existsSync(target) && readFile(realRoot, rel).text === source.text;
  if (same) {
    note("= ", `${rel} (ya estaba)`);
  } else {
    writeFile(rel, source.text, false);
    note("OK", `${rel} (creado)`);
  }
}

/* ---------- src/App.tsx ---------- */
{
  const real = readFile(realRoot, files.app);
  const source = readFile(sourceRoot, files.app);
  let text = real.text;
  let changed = false;
  const problems = [];

  // 1) imports
  const oldReact = 'import { useCallback, useEffect, useRef, useState } from "react";';
  const newReact = source.text.slice(
    source.text.indexOf('import {\n  useCallback,'),
    source.text.indexOf('} from "react";') + '} from "react";'.length,
  );
  if (!text.includes("useLayoutEffect")) {
    if (text.includes(oldReact)) {
      text = text.replace(oldReact, newReact);
      changed = true;
    } else {
      problems.push("el import de react");
    }
  }
  const slideshowImport = 'import { Slideshow } from "./Slideshow";';
  if (!text.includes("./timelinePath")) {
    if (text.includes(slideshowImport)) {
      text = text.replace(
        slideshowImport,
        `${slideshowImport}\nimport { buildTimelinePath, type Point } from "./timelinePath";\nimport { techIcons } from "./data/techIcons";`,
      );
      changed = true;
    } else {
      problems.push("los imports nuevos");
    }
  }

  // 2) componente Experience (línea de la trayectoria)
  if (!text.includes("useTimelinePath")) {
    const next = replaceRegion(text, source.text, {
      realStart: "function Experience() {",
      sourceStart: "/** Separación entre la línea y el borde",
      end: "function ContactOrbit() {",
    });
    if (next) {
      text = next;
      changed = true;
    } else {
      problems.push("el componente Experience");
    }
  }

  // 3) componente About (fondo de logos)
  if (!text.includes("TechBackdrop")) {
    const next = replaceRegion(text, source.text, {
      realStart: "function About() {",
      sourceStart: "const backdropTones",
      end: "function ProjectActions(",
    });
    if (next) {
      text = next;
      changed = true;
    } else {
      problems.push("el componente About");
    }
  }

  if (changed) writeFile(files.app, text, real.crlf);
  if (problems.length) {
    note("!!", `${files.app}: no pude aplicar ${problems.join(", ")} (copia esa parte a mano)`);
  } else {
    note(changed ? "OK" : "= ", `${files.app}${changed ? "" : " (ya estaba)"}`);
  }
}

/* ---------- src/styles.css ---------- */
{
  const real = readFile(realRoot, files.css);
  const source = readFile(sourceRoot, files.css);
  let text = real.text;
  let changed = false;
  const problems = [];

  // 1) bloque base de la línea
  if (!text.includes("useTimelinePath")) {
    const next = replaceRegion(text, source.text, {
      realStart: "\n.timeline {\n",
      sourceStart: "\n.timeline {\n",
      end: "\n.timeline__row-wrapper {",
    });
    if (next) {
      text = next;
      changed = true;
    } else {
      problems.push("el bloque .timeline");
    }
  }

  // 2) separación lateral de las filas
  const rowOld =
    ".timeline__row {\n  position: relative;\n  display: flex;\n  gap: 16px;\n  padding: 0 6px;\n}";
  if (text.includes(rowOld)) {
    text = text.replace(rowOld, rowOld.replace("padding: 0 6px;", "padding: 0 14px;"));
    changed = true;
  }

  // 3) responsive: sin row-reverse para conservar el orden cronológico
  const mediaOld =
    "  .timeline {\n    padding-right: 0;\n  }\n  .timeline__path {\n    display: none;\n  }";
  const mediaNew =
    "  .timeline__path {\n    display: none;\n  }\n  .timeline__row--reversed {\n    flex-direction: row;\n  }";
  if (text.includes(mediaOld)) {
    text = text.replace(mediaOld, mediaNew);
    changed = true;
  } else if (!text.includes(".timeline__row--reversed {\n    flex-direction: row;")) {
    problems.push("la regla responsive de .timeline");
  }

  // 4) impresión
  const printOld =
    "  .timeline__row-wrapper:not(:last-child),\n  .timeline__marker {\n    display: none;\n  }";
  const printNew =
    "  .timeline__path,\n  .timeline__marker,\n  .tech-backdrop {\n    display: none;\n  }";
  if (text.includes(printOld)) {
    text = text.replace(printOld, printNew);
    changed = true;
  } else if (!text.includes(".tech-backdrop {\n    display: none;")) {
    problems.push("la regla de impresión");
  }

  // 5) fondo de logos
  if (!text.includes(".tech-backdrop__icon {")) {
    const start = source.text.indexOf('/* "De la idea al código"');
    const end = source.text.indexOf("\n.section-heading {", start);
    const insertAt = text.indexOf("\n.section-heading {");
    if (start >= 0 && end >= 0 && insertAt >= 0) {
      const block = source.text.slice(start - 1, end + 1);
      text = text.slice(0, insertAt + 1) + block + text.slice(insertAt + 1);
      changed = true;
    } else {
      problems.push("el CSS del fondo de logos");
    }
  }

  if (changed) writeFile(files.css, text, real.crlf);
  if (problems.length) {
    note("!!", `${files.css}: no pude aplicar ${problems.join(", ")} (copia esa parte a mano)`);
  } else {
    note(changed ? "OK" : "= ", `${files.css}${changed ? "" : " (ya estaba)"}`);
  }
}

/* ---------- src/data/content.ts: orden cronológico de la timeline ---------- */
{
  const real = readFile(realRoot, files.content);
  const header = "export const timeline = [\n";
  const a = real.text.indexOf(header);
  const b = a < 0 ? -1 : real.text.indexOf("\n];", a);

  const order = [
    "1er año",
    "Proyectos de programación y videojuegos",
    "2do año",
    "Programación competitiva",
    "Desarrollo de producto web",
    "Colaborador en Astarship",
    "Finalista Caribe — ICPC 2026",
    "3er año · Semestre I",
  ];

  if (a < 0 || b < 0) {
    note("!!", `${files.content}: no encontré "export const timeline"`);
  } else {
    const body = real.text.slice(a + header.length, b + 1);
    const entries = body.match(/ {2}\{\n[\s\S]*?\n {2}\},\n/g) ?? [];
    const titleOf = (entry) => entry.match(/title: "(.*?)"/)?.[1];
    const byTitle = new Map(entries.map((entry) => [titleOf(entry), entry]));
    const sameSet =
      entries.length === order.length && order.every((title) => byTitle.has(title));

    if (!sameSet) {
      note(
        "!!",
        `${files.content}: la timeline tiene entradas distintas a las que conozco; ` +
          `ordénala a mano de la más antigua a la más reciente`,
      );
    } else {
      const sorted = order.map((title) => byTitle.get(title)).join("");
      const comment =
        "// Ordenada cronológicamente: del hito más antiguo al más reciente.\n" +
        "// La línea de la sección Trayectoria recorre las tarjetas en este mismo orden.\n";
      const hasComment = real.text.slice(0, a).endsWith(comment);
      const already = sorted === body && hasComment;
      if (already) {
        note("= ", `${files.content} (ya estaba)`);
      } else {
        const before = hasComment ? real.text.slice(0, a) : real.text.slice(0, a) + comment;
        writeFile(files.content, before + header + sorted + real.text.slice(b + 1), real.crlf);
        note("OK", `${files.content} (timeline ordenada)`);
      }
    }
  }
}

/* ---------- resumen ---------- */
console.log("\nResultado:\n" + results.map((line) => "  " + line).join("\n"));
if (backedUp.size) {
  console.log(
    `\nCopias de seguridad en ${path.join(realRoot, ".backup-antes-de-cambios")}`,
  );
}
if (results.some((line) => line.startsWith("!!"))) {
  console.log("\nHay partes que no se pudieron aplicar solas: revisa las líneas con !!.");
  process.exitCode = 2;
} else {
  console.log("\nListo. Ahora ejecuta `npm run build` (o `pnpm build`) para comprobar que compila.");
}
