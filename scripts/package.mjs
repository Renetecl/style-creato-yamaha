// Monta a pasta final do programa (EXE + exemplos) depois do `neu build`.
// Uso: node scripts/package.mjs
import { cpSync, existsSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { join } from "node:path";

const exeOrigem = join("dist", "editor-ritmos-rene", "editor-ritmos-rene-win_x64.exe");
if (!existsSync(exeOrigem)) {
  console.error("EXE não encontrado em " + exeOrigem + ". Rode antes: npm run build");
  process.exit(1);
}
const pasta = join("dist-package", "Yamaha Style Creator Studio PRO");
rmSync("dist-package", { recursive: true, force: true });
mkdirSync(pasta, { recursive: true });
copyFileSync(exeOrigem, join(pasta, "Yamaha Style Creator Studio PRO.exe"));
// Exemplos e modelos ao lado do EXE (o botão "Importar da pasta do programa" lê daqui)
cpSync("exemplos", pasta, { recursive: true });
// Versão HTML reserva (abre no Chrome/Edge; sem as janelas nativas do Windows)
copyFileSync(join("src", "index.html"), join(pasta, "Yamaha-Style-Creator-Studio-PRO-HTML.html"));
console.log("Pacote montado em: " + pasta);
