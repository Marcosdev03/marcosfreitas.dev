# Marcos Freitas Dev

Portfólio profissional em português, desenvolvido com Next.js App Router, TypeScript, Tailwind CSS, Lucide e Framer Motion.

## Executar localmente

Use Node.js 20.9 ou superior.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000.

## Validação e produção

```bash
npm test
npm run typecheck
npm run build
npm start
```

Os testes automatizados verificam a presença das páginas, os destinos da navegação, os dados dos projetos e a consistência dos certificados e seus arquivos locais. A compilação verifica também a integração das páginas com o Next.js.

## Páginas

- `/` apresenta o perfil e os destaques.
- `/projetos` reúne os projetos e `/projetos/[slug]` apresenta cada projeto.
- `/experiencia` reúne a trajetória profissional e a formação.
- `/stack` apresenta as áreas de atuação e tecnologias.
- `/certificados` organiza cursos e credenciais. `/certificados/[slug]` mostra o comprovante.
- `/contato` reúne os canais profissionais.

## Atualizar conteúdo

Os dados estão em `src/data/`. O arquivo `profile.ts` reúne os dados pessoais e contatos. `projects.ts` contém projetos, links e tecnologias. `experience.ts` contém a trajetória e a formação. `certifications.ts` organiza credenciais por categoria e tipo. Os comprovantes ficam em `public/certificates/` e suas dimensões em `certificate-images.json`.

A certificação profissional AWS é apresentada separadamente dos cursos e treinamentos. O preparatório CTFL está identificado como curso. As duas imagens do curso de Amazon Bedrock representam um único comprovante na biblioteca.

O tema inicial é escuro. A preferência de tema é preservada no navegador. Os estilos e tokens visuais estão em `src/app/globals.css`.

## Docker

```bash
docker compose up --build
```

O serviço fica disponível em http://localhost:8080.
