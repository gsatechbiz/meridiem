# Meridiem Inc. — site institucional

Site institucional da Meridiem Inc., Growth Partner com foco em soluções de inteligência. Vende a Meridiem para quem ainda não a conhece.

**Inteligência para decidir, com clareza.**

## Como abrir

Sem build nem dependências. Para servir localmente:

```bash
python -m http.server 5173
```

Depois acesse `http://localhost:5173`.

## Estrutura

| Caminho | |
|---|---|
| `index.html` | página inicial, com a narrativa de venda |
| `agencias/index.html` | oferta para agências independentes (white label ou marca Meridiem) |
| `metodo/index.html` | método completo: camadas, oito etapas, índices, prateleira digital e produtos |
| `404.html` | página de endereço não encontrado |
| `assets/site.css`, `assets/site.js` | estilo e comportamento compartilhados pelas páginas |
| `og.png` | imagem de compartilhamento em redes sociais |
| `fonts/` | Geist (títulos), Caveat (anotações), Arimo e Carlito, com as licenças em `LICENSES.md` |
| `radar-de-mercado/`, `ojas-sanctuary/`, `estudos/` | páginas hospedadas, com CSS próprio |

O visual está descrito em `MeridiemOS/DESIGN.md` e o plano do redesign em `MeridiemOS/projects/institucional/outputs/2026-12-01-redesign-site-plano.md`.

## Conteúdo da página inicial

| Seção | Assunto |
|---|---|
| Hero | O dashboard melhora. O negócio, não. |
| 02 | Frases que o visitante reconhece e marca |
| 03 | A causa: o relatório pergunta, a Meridiem acrescenta |
| 04 | O mapa: a prateleira digital, com troca entre ser encontrado e converter |
| 05 | Como a Meridiem resolve: ler, priorizar, decidir, e o mapa de soluções |
| 06 | O que a experiência muda |
| 07 | Não executar é uma escolha |
| 08 | Como começar: Radar de Mercado, Projeto, Parceria Contínua e os três casos |
| 09 | Perguntas que a gente ouve |
| Fechamento | Melhorar a decisão antes de melhorar o indicador |

Todos os botões de conversa abrem o formulário "Agende uma conversa" no Google Forms.

## Publicação

O site é servido pelo GitHub Pages a partir do branch `main`, na raiz. O `.nojekyll` impede que o GitHub processe o HTML.

## Acessibilidade

As páginas respeitam `prefers-reduced-motion` e funcionam pelo teclado. O tema escuro não está implementado na versão de 01/12/2026.

## Contato

comercial@meridieminc.com.br
