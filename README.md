# Site Audi — Avante

Landing page inspirada na marca Audi, com design escuro premium, animações suaves e foco em tecnologia/esportividade.

## Funcionalidades
- Hero com anéis animados (keyframes CSS)
- Grid de 4 modelos de carros com cards hover
- Seção de inovação com ícones SVG
- Seção motorsport
- Footer com marca e links
- Totalmente responsivo (mobile-first)
- Zero dependências externas

## Estrutura de arquivos
- `index.html` — estrutura da página
- `css/style.css` — estilos e animações
- `js/main.js` — interações leves (scroll reveal, nav)
- `assets/` — imagens e SVGs
- `.gitignore` — logs, node_modules, .DS_Store

## Como rodar localmente
```bash
cd ~/sites/site-audi
python3 -m http.server 8080
# Acesse http://localhost:8080
```

## Deploy
Via Vercel CLI:
```bash
vercel --token <token> --prod
```

## Tecnologias
HTML5, CSS3 (Grid + Flexbox), Vanilla JS, SVG inline

## Créditos
Design original criado por IA. Site demonstrativo, sem afiliação oficial com a Audi AG.
