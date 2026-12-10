# Natal Delicioso — Página de vendas

Landing page estática do e-book **Natal Delicioso** (+20 receitas especiais).

## Conteúdo do repositório

```text
index.html      ← página principal (obrigatória para GitHub Pages)
css/styles.css  ← estilos responsivos
js/main.js      ← validação do formulário
README.md       ← este arquivo
```

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie **todos** os arquivos desta pasta (mantenha a estrutura `css/` e `js/`).
3. Em **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: `main` (ou `master`)
   - Folder: `/ (root)`
4. Salve e aguarde 1–2 minutos.

O site ficará em:

`https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`

### Evitar erro 404

- O arquivo precisa se chamar **`index.html`** na raiz do repositório.
- Não apague as pastas `css/` e `js/`.
- Se o repositório for só para Pages, use a pasta raiz, não um subfolder.

## Testar no computador

Abra o arquivo `index.html` no navegador, ou use um servidor local:

```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

## Personalizar o pagamento

No `index.html`, procure o bloco com id `espaco-pagamento` e substitua pelo botão/link da sua plataforma (Pix, Hotmart, Kiwify, Mercado Pago etc.).

## Preço e texto

Valor atual: **R$ 9,99**  
Oferta: **+20 receitas**
