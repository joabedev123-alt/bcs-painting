# BCS Painting And Services

Site institucional em inglês (`/en`) e espanhol (`/es`). A raiz `/` redireciona para `/en`.

## Execução local

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`. O formulário de orçamento só aparece quando o provedor de e-mail está configurado. Sem isso, a página de contato mostra telefone, SMS e e-mail.

Comandos de verificação:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Variáveis

Copie `.env.example` para `.env.local`.

| Variável | Função |
| --- | --- |
| `SITE_URL` | URL pública, sem barra no final. Entra em canonical, Open Graph, sitemap e robots. Defina antes do build. |
| `SITE_INDEXABLE` | `true` só em produção. Qualquer outro valor deixa o site fora do índice. |
| `RESEND_API_KEY` | Chave do Resend, só no servidor. |
| `CONTACT_FROM_EMAIL` | Remetente verificado no Resend. Obrigatório para o formulário aparecer. |
| `CONTACT_TO_EMAIL` | Destino. Se vazio, usa `bcspaintingandservices@gmail.com`. |

O e-mail enviado usa `Reply-To` do visitante quando ele informa um endereço. O limite local é de 5 envios por hora por IP, na memória do processo. Em mais de uma instância, troque esse limite por um armazenamento compartilhado.

## Cadastrar um serviço

Edite `src/content/catalog.ts` e `src/content/service-copy.ts` com o mesmo `id`.

- `published: true` inclui o serviço no menu, nas páginas, no seletor do formulário e no sitemap.
- `group: "primary"` coloca pintura na frente. `group: "complementary"` vem depois.
- Preencha `slugs`, `nav` e a copy em `en` e `es`.

Não é preciso criar um arquivo de rota. O endereço fica `/en/services/[slug]` e `/es/servicios/[slug]`.

## Cadastrar uma obra

Adicione um objeto em `src/content/projects.ts` e marque `published: true`.

- `serviceIds` usa os ids do catálogo.
- `slugs`, `title`, `summary`, `paintingType` e o `alt` de cada foto precisam existir nos dois idiomas.
- As imagens temporárias ficam em `public/images/`. Para trocar uma foto, substitua o arquivo e mantenha o mesmo nome. Se o nome mudar, atualize o caminho em `src/content/images.ts` ou `src/content/projects.ts`.
- `city` só entra quando o cliente autorizar publicar a cidade.
- `comparison.before` e `comparison.after` só juntos, e apenas se forem o mesmo projeto.

Com a lista vazia, a Home não mostra módulo de obras e a página de projetos leva ao Instagram, sem filtros.

## Trocar a logo

O arquivo atual, `public/brand/logo-original.jpg`, é a arte original em relevo. Ela aparece no hero e em Sobre. A barra de navegação usa `public/brand/logo-navbar.png`, recortada dessa arte com fundo transparente.

`navbarLogo` em `src/content/site.ts` aponta para esse arquivo, com `src`, `width` e `height`.

## Checklist de publicação

- Definir `SITE_URL` com o domínio final e `SITE_INDEXABLE=true`.
- Confirmar remetente no Resend e testar um envio real.
- Revisar telefone, e-mail e Instagram.
- Trocar a logo da navegação se o arquivo limpo tiver sido aprovado.
- Publicar fotos de obra somente com autorização e texto alternativo.
- Conferir `/sitemap.xml`, canonical e a troca de idioma em cada serviço.

## Pendências

- Domínio público ainda não definido.
- A logo da navegação foi recortada do JPEG original. Um arquivo vetorial limpo pode substituí-la depois.
- As fotos atuais em `public/images/` são temporárias e devem ser substituídas pelas fotos aprovadas.
- Credenciais do formulário (Resend) ainda não foram fornecidas.
- Cidades específicas, histórico, licenças, seguros e depoimentos só entram quando o cliente confirmar.
