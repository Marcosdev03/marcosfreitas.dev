# Arquitetura do portfólio

## Ambiente publicado

O portfólio usa Next.js App Router, TypeScript e Tailwind CSS. As páginas são renderizadas no servidor, com componentes interativos para tema, cópia de e-mail e Spotlight.

```text
Navegador → marcosfreitas.dev → serviço web do portfólio na VPS
                                      ↓
                               Docker Compose
                                      ↓
                              Next.js na porta 3000
```

O Compose publica a porta do contêiner em `127.0.0.1:8080` na VPS. O Dockerfile compila a aplicação em uma etapa de construção e copia a saída do Next.js para a imagem de execução. A publicação verificada foi feita diretamente na VPS.

## Possível implantação na AWS

Uma alternativa futura é publicar a imagem no Amazon ECR e executar o contêiner no Amazon ECS com Fargate, recebendo tráfego por um Application Load Balancer. O custo depende da região, do tráfego e da capacidade escolhida. Essa infraestrutura ainda não foi implantada ou validada para este projeto.
