// Teste de fumaça: confere que o código da V11 está íntegro no repositório.
// Uso: npm test
import { readFileSync, existsSync, statSync } from "node:fs";

let falhas = 0;
function ok(cond, msg) {
  console.log((cond ? "OK   " : "FALHA") + " " + msg);
  if (!cond) falhas++;
}

const html = readFileSync("src/index.html", "utf8");
ok(html.length > 500000, "src/index.html é o programa completo da V11 (" + html.length + " caracteres)");
ok(html.includes('src="js/neutralino.js"'), "biblioteca Neutralino carregada (janelas nativas do Windows)");
for (const trecho of ["Funções — organizadas do seu jeito", "Loop Guitar", "Drum Setup", "Ler expansões", "Meus timbres", "Inspetor", "CASM", "PSR-S670"]) {
  ok(html.includes(trecho), "função presente: " + trecho);
}

const catalogo = JSON.parse(readFileSync("src/catalogo-psr-s670.json", "utf8"));
ok(catalogo.count === 1195 && catalogo.voices.length === 1195, "catálogo PSR-S670 com 1.195 timbres");
ok(catalogo.voices.some((v) => JSON.stringify(v).includes("Accordion")), "sanfona (Accordion) está no catálogo");

const cfg = JSON.parse(readFileSync("neutralino.config.json", "utf8"));
ok(cfg.documentRoot === "/src/" && cfg.cli.resourcesPath === "/src/", "neutralino.config.json aponta para src/");
ok(existsSync("src/js/neutralino.js") && statSync("src/js/neutralino.js").size > 10000, "src/js/neutralino.js presente");
ok(existsSync("exemplos/Ritmo-Exemplo-Arrocha.sty"), "ritmo de exemplo .sty presente");
ok(existsSync("exemplos/modelos-generos/Modelo-piseiro.json"), "modelos de gêneros presentes");

const arrocha = JSON.parse(readFileSync("exemplos/Arrocha-Seresta-Rene.json", "utf8"));
ok(JSON.stringify(arrocha).includes("92"), "projeto Arrocha Seresta (92 BPM) presente");

if (falhas) {
  console.error(falhas + " verificação(ões) falharam.");
  process.exit(1);
}
console.log("Tudo certo.");
