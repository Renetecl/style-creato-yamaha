# Yamaha Style Creator Studio PRO — do Rene

Criador e editor de **styles (ritmos) Yamaha para o teclado PSR-S670**, em programa
`.EXE` para PC (Windows). Programa independente do Rene — **não é produto oficial
da Yamaha** e não tem afiliação com a Yamaha Corporation; o nome do teclado é citado
só para indicar compatibilidade.

## Baixar o programa pronto (sem programar nada)

1. Abra a aba **Releases** deste repositório (ou a aba **Actions**, última compilação).
2. Baixe `Yamaha-Style-Creator-Studio-PRO-Windows.zip`.
3. Extraia a pasta inteira e abra **`Yamaha Style Creator Studio PRO.exe`**.
   Requer Windows 10/11 64 bits com Microsoft Edge WebView2 (já vem no Windows atual).
   Como o EXE não tem assinatura digital, o Windows SmartScreen pode avisar na
   primeira vez: clique em **Mais informações → Executar assim mesmo**.

## O que o programa faz

- **Criar ritmos do zero**: 15 seções (Intro 1/2/3, Main A–D, Fill A–D, Break,
  Ending 1/2/3), pistas 9–16 (RHY1, RHY2, BASS, CHD1, CHD2, PAD, PHR1, PHR2)
  + 8 pistas auxiliares, padrões em CM7, BPM próprio em cada seção.
- **Gravar pista por pista** tocando no teclado via USB MIDI, com metrônomo,
  contagem de 1 compasso, Punch e gravação passo a passo (step).
- **Piano Roll** completo: mover, copiar, quantizar, força (velocity) e faixas de
  CC1/CC64/CC11/Pitch Bend; editor de eventos.
- **Loop Guitar**: cada tecla dispara uma fatia do loop; grava só a parte maior e
  o programa cria a menor configurando o CASM; busca loops em outros ritmos e
  salva presets.
- **Bateria**: Drum Manager/Edit/Setup por peça (volume, pan, afinação, reverb,
  chorus, DSP, filtro e mais), troca de uma peça por outro kit e presets de bateria.
- **Mixer e efeitos** por pista e por seção (controles MIDI enviados ao teclado).
- **Timbres**: catálogo com os 1.195 timbres de fábrica do PSR-S670, busca em
  português (ex.: "sanfona"), ouvir no teclado conectado, biblioteca **Meus timbres**
  persistente e **leitura de timbres de expansão** (MSB 62/63).
- **Copiar e aproveitar**: copiar pista de outro ritmo com notas, timbre, mixagem e
  CASM; juntar guitarra maior+menor em um canal; testar trocando os acordes;
  música de referência com separação aproximada de instrumentos, cortes por seção
  e detecção de BPM.
- **CASM/MAESTRO** editável, preservando dados desconhecidos do arquivo.
- **Segurança**: cópia automática a cada minuto e recuperação se faltar energia.
- **Arquivos**: projeto `.YSCS` (e JSON antigo), importar STY/PRS/MIDI/projeto,
  exportar **MIDI** e **STY SFF1/SFF2** (experimental, ver limites).
- Interface DARK grafite/preto com azul elétrico, painéis organizados
  (seções, arranjo, mixer, inspetor) e opção de layout anterior.

## Como o EXE é gerado no GitHub (automático)

Este repositório compila sozinho: a cada envio de código, o **GitHub Actions**
(arquivo `.github/workflows/build-windows.yml`) roda num computador Windows do
GitHub, instala as ferramentas, testa o código, compila o `.EXE` com o
[Neutralinojs](https://neutralino.js.org/) e guarda o ZIP para baixar na aba
**Actions**. Ao marcar uma versão com tag (ex.: `v11.0.0`), ele também publica
uma **Release** com o ZIP anexado. Não é preciso instalar nada no PC para isso.

## Rodar e compilar no seu PC (para quem programa)

Requer [Node.js](https://nodejs.org/) 18 ou mais novo.

```bash
npm install     # instala a ferramenta de compilação (Neutralino CLI)
npm test        # teste de fumaça do código
npm run dev     # abre o programa em modo de desenvolvimento
npm run dist    # compila o EXE e monta a pasta final em dist-package/
```

Sem compilar, também dá para abrir `src/index.html` no Chrome/Edge como versão
reserva (sem as janelas nativas do Windows; o Web MIDI funciona no navegador).

## Estrutura das pastas

```
src/index.html              O programa inteiro (interface + lógica, arquivo único)
src/js/neutralino.js        Biblioteca do motor Neutralino (janelas/arquivos nativos)
src/icons/                  Ícones do programa
src/catalogo-psr-s670.json  Catálogo com os 1.195 timbres do PSR-S670
exemplos/                   Ritmos de exemplo, modelos de gêneros e listas de timbres
neutralino.config.json      Configuração da janela e da compilação
scripts/package.mjs         Monta a pasta final (EXE + exemplos)
tests/smoke.mjs             Teste de fumaça (npm test)
.github/workflows/          Compilação automática do EXE no GitHub
```

O programa é um arquivo HTML único de propósito: é o código real e testado da
versão V11, sem reescrever nada — assim nenhuma função se perde na mudança para
o GitHub. Se um dia for modularizado, será por partes, testando cada uma.

## Limites honestos

- **STY direto é experimental** até ser validado no PSR-S670 real. O caminho
  garantido é exportar **MIDI** e converter com o midi2style, levando o `.sty`
  ao teclado por pendrive USB.
- O BPM por seção fica no projeto e no MIDI; o formato STY guarda um tempo geral só.
- Reverb/chorus/DSP quem faz é o teclado: os controles do mixer são MIDI, não
  processamento de áudio.
- O teclado **não envia os nomes** dos timbres de expansão por MIDI; a leitura de
  expansões usa os endereços (MSB/LSB/Program) e os nomes vêm do pacote ou de você.
- Trocar uma peça da bateria usa uma pista auxiliar com o outro kit (um kit é um
  timbre único no teclado; não troca sample por dentro).
- Web MIDI dentro do EXE depende do WebView2; a versão HTML no Chrome/Edge é a reserva.

## Licença

MIT — o programa é do Rene e o código fica aberto neste repositório; quem baixar
pode usar e modificar, mantendo o aviso de copyright. Ver `LICENSE`.
