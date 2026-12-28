# Marcos Freitas Dev

Portfólio multipágina em Next.js App Router, TypeScript e Tailwind CSS 4.

## Executar

Use Node.js 20.9 ou superior.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para validar a versão de produção, execute `npm test`, `npm run typecheck` e `npm run build`. Depois, `npm start` inicia o servidor compilado.

## Organização

- `src/app/` contém rotas, metadados e estilos globais.
- `src/components/layout/` contém marca, cabeçalho, rodapé e composição das páginas.
- `src/components/sections/` reúne as seções renderizadas no servidor.
- `src/components/ui/` reúne componentes reutilizáveis, incluindo `ThemeToggle`, `CopyEmailButton` e `SpotlightCard`.
- `src/data/` reúne os dados tipados de perfil, projetos, experiência, stack e certificados.
- `public/` contém imagens, comprovantes e o currículo fornecido.

As páginas e seções são Server Components. Os três componentes interativos declaram `use client`. O provedor de tema da biblioteca `next-themes` preserva a preferência e aplica o tema antes da hidratação.

O Spotlight atualiza `--mouse-x` e `--mouse-y` diretamente no elemento durante o movimento do mouse. O gradiente e a borda são desenhados em CSS. O efeito aparece em dispositivos com hover e ponteiro preciso. A preferência por movimento reduzido desativa o efeito e as transições.

Os filtros de projetos usam URLs em `/projetos?estado=publicados` e `/projetos?estado=em-desenvolvimento`. Os projetos destacados na página inicial são definidos por `featured` em `src/data/projects.ts`. O Barber Hub permanece acessível na listagem e na página de detalhes.

O PDF em `public/curriculo/` é o arquivo fornecido. Revise os dados de contato antes de publicar, pois esse arquivo fica disponível para download público.

## Docker

```bash
docker compose up --build
```

O serviço fica disponível em http://localhost:8080.

Veja [a arquitetura de publicação](docs/arquitetura.md) para conhecer o ambiente atual e uma opção futura na AWS.
