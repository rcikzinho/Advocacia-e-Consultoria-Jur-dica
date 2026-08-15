# Site — Taís Amaral Gomes | Advocacia e Consultoria Jurídica

Site institucional de uma página (one-page) para a advogada Taís Amaral Gomes, em Santa Rita do Sapucaí - MG.

## 1. O que foi criado

Um site em HTML/CSS/JavaScript puro (sem necessidade de Node.js, build ou servidor), com todas as seções pedidas:

Header fixo → Hero → Sobre → Áreas de atuação → Diferenciais → Avaliações (Google, 5,0 ★, 4 avaliações reais) → Como funciona o atendimento → CTA → Localização (com mapa) → Contato (formulário + WhatsApp) → Footer.

Identidade visual: azul-marinho profundo + dourado discreto, tipografia serifada elegante (Cormorant Garamond) + Inter no corpo do texto, com a balança da justiça em traço fino como elemento de assinatura visual (sutil, no hero e nos espaços reservados para foto).

**Importante — nada foi inventado:**
- Não há número da OAB, especializações, tempo de experiência, prêmios ou resultados jurídicos — esses campos foram deixados como **espaços reservados**, claramente marcados como "em breve" (seção Sobre e rodapé).
- Não há foto da Dra. Taís — o espaço está reservado com uma moldura elegante e o aviso "Foto profissional em breve", para não sugerir que qualquer imagem genérica seria ela.
- Somente a área "Advocacia Civil" aparece como confirmada; as demais (Família, Contratual, Imobiliário) aparecem como tags tracejadas "em breve", prontas para ativar quando confirmadas.
- As 3 avaliações são exatamente as que você forneceu — nenhuma foi criada.
- O botão "Ver avaliações no Google" está funcional, mas como não recebi o link do perfil no Google, ele mostra um aviso pedindo para você colocar o link (veja abaixo como ativar).

## 2. Estrutura de arquivos

```
tais-advocacia/
├── index.html          → Site inteiro (uma página, com âncoras por seção)
├── css/
│   └── styles.css        → Todo o design (cores, tipografia, componentes)
├── js/
│   ├── main.js             → Dados da profissional, header/footer, menu, formulário
│   └── icons.js              → Ícones SVG (inclui a balança da justiça)
├── img/
│   └── favicon-*.png       → Ícone da aba do navegador (monograma "TA")
└── README.md
```

## 3. Como executar

Duplo clique em `index.html` já funciona. Ou, se preferir rodar por servidor local:

```
python3 -m http.server 8000
```

E acesse `http://localhost:8000`.

## 4. Onde alterar os dados

Abra `js/main.js` e edite o objeto `PROFESSIONAL` no topo do arquivo — nome, telefone, WhatsApp, endereço, nota do Google. Isso atualiza automaticamente todo o site (header, contato, rodapé, botão flutuante de WhatsApp).

## 5. Como ativar o link de avaliações do Google

No `index.html`, procure por `id="googleReviewsBtn"` e, no final do arquivo, troque este trecho:

```js
gBtn.setAttribute("href", "#");
gBtn.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Link para as avaliações no Google em breve...");
});
```

Por:

```js
gBtn.setAttribute("href", "https://SEU-LINK-DO-GOOGLE-AQUI");
gBtn.setAttribute("target", "_blank");
gBtn.setAttribute("rel", "noopener");
```

## 6. Como adicionar a foto profissional e completar o "Sobre"

Quando tiver a foto e as informações (OAB, formação, especializações):

1. Salve a foto em `img/` (ex: `img/tais-amaral-gomes.jpg`).
2. No `index.html`, troque o bloco `<div class="hero-figure">...</div>` e `<div class="about-frame">...</div>` por uma tag `<img src="img/tais-amaral-gomes.jpg" alt="Taís Amaral Gomes">`.
3. Remova ou atualize o aviso `.pending-note` na seção Sobre com as informações reais (OAB, formação etc.).
4. Atualize `OAB: a informar` no rodapé (`js/main.js`, função `renderFooter`).

## 7. Como colocar em produção

Site 100% estático — pode ser hospedado gratuitamente em Netlify, Vercel, GitHub Pages, ou qualquer hospedagem tradicional via FTP.

## 8. Antes de publicar — pontos de atenção

- [ ] Adicionar a foto profissional da Dra. Taís.
- [ ] Preencher número da OAB, formação e especializações (quando confirmadas).
- [ ] Ativar o link de avaliações do Google (item 5 acima).
- [ ] Confirmar se outras áreas de atuação (Família, Contratual, Imobiliário etc.) devem ser ativadas.
- [ ] Testar o WhatsApp, o menu mobile e o formulário em um celular real.
