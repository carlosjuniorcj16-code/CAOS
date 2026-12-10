# CAOS — piloto de prospecção por e-mail

## Princípios

- O catálogo é uma lista de links; estar listado **não** significa que o proprietário autorizou marketing por e-mail.
- Não coletar e-mails pessoais em massa, não adivinhar endereços e não usar bases compradas.
- Pesquisar somente contatos comerciais/institucionais publicados pelo próprio site ou contatos que deram opt-in explícito.
- Registrar a URL da página oficial onde o contato foi encontrado e a base do contato.
- Respeitar imediatamente pedidos de não contato e manter uma lista de supressão antes de qualquer nova campanha.
- A única oferta opcional é o CAOS Lifetime Sponsor: US$ 20 em pagamento único, com listagem identificada durante a vida útil do diretório, sujeita às políticas editoriais, de segurança e qualidade dos links. Listagens comuns permanecem gratuitas.nding Sponsor limitado, US$ 20 em pagamento único; Monthly Sponsor, US$ 20/mês; Annual Sponsor, US$ 200/ano. A permanência do link comum no catálogo não depende de pagamento.
- Founding Sponsor oferece identificação de patrocinador durante a vida útil do diretório, sujeita às políticas editoriais, de segurança e qualidade dos links; não oferece posição permanente na homepage, exclusividade ou imunidade. Monthly e Annual oferecem uma posição adicional claramente identificada durante o período pago. Nenhum plano compra ranking editorial, endosso, tráfego ou vendas.
- **Cobrança:** todos os pagamentos e renovações são processados manualmente no momento. Monthly e Annual não renovam automaticamente; não existe checkout integrado nem cobrança recorrente automática confirmada. Não anunciar PayPal, assinatura automática ou pagamento concluído sem evidência funcional.
- A automação comercial pode enviar somente mensagens individualizadas em baixo volume, após verificar a página oficial, o endereço profissional publicado, a pertinência e a base legal aplicável. Limite operacional: até 3 primeiras mensagens por dia e 15 por semana; nunca usar CC/BCC em lote.
- Respeitar a lista de supressão e não enviar novos contatos após oposição, reclamação, bounce ou pedido de descadastro. Não fazer follow-up sem resposta que convide a continuar.
- O script local descrito aqui continua sem enviar e-mails: ele exporta contatos e gera arquivos .eml para revisão. O envio automatizado é uma operação separada, via Gmail conectado, com os limites acima.

## Fluxo

1. Exportar uma amostra determinística de 100 registros, distribuída pelo catálogo:
   `python scripts/outreach_pilot.py export-sample --count 100`
2. Pesquisar manualmente a página oficial de contato de cada organização/site.
3. Preencher `contact_email`, `contact_name`, `contact_role`, `contact_source_url`, `contact_verified=yes` e `contact_basis`.
4. Usar `contact_basis=public_business_contact` somente para endereço profissional publicado para contato comercial; ou `explicit_opt_in` para consentimento documentado. Não usar contato pessoal encontrado por enriquecimento automatizado.
5. Definir `approval=approved` somente depois da revisão humana daquele destinatário.
6. Antes de gerar mensagens, publicar e revisar os termos da oferta e preencher `offer_terms_url` e `offer_terms_version` em cada linha aprovada.
7. Gerar arquivos para revisão:
   `python scripts/outreach_pilot.py build-drafts`
8. Revisar cada arquivo .eml. A ferramenta não envia e não cria rascunhos no Gmail. O envio via automação ocorre individualmente, em baixo volume e somente depois de verificação de cada contato; respostas e descadastros devem ser monitorados.

## Campos de controle

- `contact_verified`: yes/no — confirmação manual do endereço e da sua publicação.
- `contact_source_url`: URL exata da página oficial de contato.
- `contact_basis`: `public_business_contact` ou `explicit_opt_in`.
- `approval`: pending/approved/rejected.
- `offer_terms_url` e `offer_terms_version`: termos publicados e versão aprovada.
- `status`: estado operacional; não substitui a lista de supressão.

## Limites desta primeira versão

- Não faz scraping de sites, descoberta automática de e-mails ou disparo em massa.
- Não presume que um endereço de e-mail no site autorize qualquer finalidade de marketing. A legitimidade do contato deve ser avaliada caso a caso, conforme a LGPD e as regras aplicáveis ao destinatário.
- Não promete cobertura jurídica ou técnica além do que estiver definido nos termos publicados.
- O Gmail conectado ao ChatGPT pode ser usado posteriormente para criar rascunhos, depois que os contatos forem pesquisados, validados e aprovados. Esta ferramenta local exporta .eml para inspeção; não contém credenciais nem tokens.
