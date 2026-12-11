# Natal Delicioso — Página de vendas

Landing page estática do e-book **Natal Delicioso** (+20 receitas).

## Arquivos

```text
index.html         Página principal + avaliações + checkout Kiwify
privacidade.html   Política de Privacidade
cookies.html       Política de Cookies
css/styles.css     Estilos responsivos
js/main.js         Aviso de cookies (sem dados pessoais)
README.md          Este arquivo
```

## Pagamento (Kiwify)

Link oficial de checkout:

https://pay.kiwify.com.br/psh8Hmn

O site **não coleta** nome, e-mail, cartão ou CPF. O visitante é enviado à Kiwify com `target="_blank"` e `rel="noopener noreferrer"`.

## Privacidade e cookies

- Sem formulário próprio de dados pessoais
- Sem banco de dados neste site
- Apenas `localStorage` com a chave `nd_cookie_ok` (lembra que o aviso foi fechado)
- Páginas legais: `/privacidade.html` e `/cookies.html`

## Publicar no GitHub Pages

1. Envie todos os arquivos mantendo a estrutura de pastas.
2. **Settings → Pages** → branch `main`, pasta `/ (root)`.
3. O arquivo principal deve ser `index.html` na raiz.

URL típica: `https://SEU-USUARIO.github.io/NOME-DO-REPO/`

## Testar localmente

Abra `index.html` no navegador ou:

```bash
python3 -m http.server 8080
```
