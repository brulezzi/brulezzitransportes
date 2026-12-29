# CLAUDE.md — Site Brulezzi Transportes

> Arquivo de contexto permanente, carregado automaticamente ao abrir uma conversa nesta pasta.
> Documentação completa (com dados sensíveis) fica em `C:\Users\Acer\OneDrive\Desktop\brulezzi transportes\` — leia `PROJETO-SITE-BRULEZZI.md` lá se precisar de detalhe técnico ou de credenciais.

---

## O que é este projeto

Site institucional/comercial da **Brulezzi Transportes** (motoboy, utilitário e caminhão — Campinas e todo o estado de São Paulo), no ar em **motoboycampinas24h.com**. Código estático (HTML/CSS/JS puro, sem framework), deploy automático via GitHub → webhook → VPS.

Este projeto é **independente** do "SaaS VC 2.0" / CRM Debby — não misturar, não mover código pra lá.

---

## Regra estratégica fixa: conteúdo é SEMPRE B2B

Antes de escrever qualquer palavra-chave, título ou página nova:

- Foco: empresa de qualquer porte (pessoa jurídica) — nunca pessoa física curiosa de corrida avulsa isolada
- Nunca usar termo que atraia gente procurando **emprego** de motoboy (sempre qualificar: "empresa", "contratar", "24h")
- Nunca se posicionar perto de **mototáxi**, **app tipo iFood/Rappi**, **entrega de comida** ou **entrega de flores**

Detalhe completo em `BRAND-SYSTEM.md` (pasta de documentação no OneDrive).

## Skills disponíveis nesta pasta

- **`deploy-brulezzi`** — fluxo de editar → validar → commit → push, e troubleshooting se o deploy não refletir
- **`nova-pagina-servico-brulezzi`** — como criar página nova de serviço seguindo o padrão do site

## Como validar antes de publicar (comandos conferidos em 05/10/2026)

```
node --check script.js && node --check analytics.js && node --check site.js
node scripts/validate-site.cjs
node --test tests/contact.test.cjs
```

Todos precisam passar. O GitHub roda os mesmos comandos antes de publicar.

## Regras de segurança para o Claude

- `git push` na `main` PUBLICA o site em produção. Nunca fazer commit nem push sem o usuário pedir explicitamente.
- Nunca usar `git add -A`. Adicionar só os arquivos alterados, citando o nome de cada um.
- Mostrar o que mudou (diff) e rodar as validações antes de propor commit.
- Não alterar `.github/workflows/` nem `deploy.sh` sem pedir.
- Repositório público: nunca escrever senha, token, IP ou dados de acesso em nenhum arquivo.
- Mudança de texto comercial (preço, telefone, cobertura): confirmar com o usuário, não inventar.

## Estrutura do site

**`/logistica-ecommerce/` foi removida em 19/08/2026** (redirect pra `/motoboy-para-empresas/`) — o site não faz mais nenhuma menção a e-commerce/marketplace, decisão consciente pra focar 100% em B2B urgente (ver Cockpit, seção de 19/08).

| Página | URL |
|---|---|
| Home | `/` |
| Motoboy 24h | `/motoboy-24h/` |
| Veículo Utilitário | `/veiculo-utilitario/` |
| Cargas Médicas/Laboratoriais | `/transporte-cargas-medicas/` |
| Malote e Cartório | `/malote-cartorio/` |
| Motoboy para Empresas (B2B) | `/motoboy-para-empresas/` |
| Despacho em Aeroportos | `/despacho-aeroportos/` |
| Sobre | `/sobre/` |
| Central de Perguntas Frequentes | `/perguntas-frequentes/` |
| Páginas de cidade (7) | `/motoboy-sao-paulo/`, `/motoboy-guarulhos/`, `/motoboy-hortolandia/`, `/motoboy-paulinia/`, `/motoboy-rio-claro/`, `/motoboy-jundiai/`, `/motoboy-indaiatuba/` |
| Centro de Conhecimento (hub + Glossário + Bastidores) | `/centro-de-conhecimento/` |
| Blog (3 posts) | `/blog/` |

## Infraestrutura (resumo — detalhe completo na documentação externa)

- GitHub: `github.com/brulezzi/brulezzitransportes` (branch `main`, **repositório público** — nunca commitar token/senha aqui)
- VPS e webhook de deploy: IP, porta e token ficam só na documentação privada do OneDrive (repositório é público)
- Analytics: GA4 `G-CENYXB4MYP`, Search Console verificado e vinculado
- Google Meu Negócio: perfil novo aprovado (perfil antigo de 2022 ficou suspenso, abandonado — não usar)

## Dados do negócio

| Campo | Valor |
|---|---|
| CNPJ | 40.767.846/0001-76 |
| WhatsApp | (19) 99244-5953 |
| E-mail público | comercial@motoboycampinas24h.com |
| Endereço | Não publicar rua (o antigo saiu do site em 29/12/2026). Usar só Campinas-SP |
| Cobertura | Campinas, Americana, Rio Claro, Jundiaí, São Paulo + região metropolitana e interior |

## Pendências importantes (ver Cockpit completo pra detalhe)

- Perfil duplicado "Motoboy Campinas" (168 avaliações, mesmo endereço, telefone de terceiro) — não resolvido
- Google Ads ativo ("Motoboy Urgente - Campinas", reativada em 31/08/2026, R$35/dia) — checar se o gasto real bate com o orçamento configurado (achado em 11/09: gasto muito abaixo do esperado, ver Cockpit)
- Conferir logo "Altecs" na seção de clientes (pode estar cortado)
- Tráfego de cidade suspeita (Kabul/Ashburn/NY, ~19% dos usuários) sem filtro no GA4

---

> Última atualização: 2026-10-05

## VPS: consultar PORTAS-VPS antes de mexer
Antes de criar qualquer porta, rota, proxy_pass ou serviço na VPS, consulte o arquivo PORTAS-VPS.md (guardado fora deste repositorio, na pasta _Global do workspace local) e siga o processo dele. Depois de criar, atualize o arquivo imediatamente. A VPS é compartilhada por todos os projetos.
