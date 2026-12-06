# Vinculum — Connection & Automation
K&G Vision · conceito em desenvolvimento · 2026-12-06

**Estado:** apresentação estática e simulações fictícias. Não é um produto operacional, não recebe pagamentos, nem mensagens reais. Nenhum cliente ou integração foi homologado.

## Visão
Motor multissetorial configurável: alimentação, manutenção/reparos, assistência técnica, varejo, agendamentos e operações. Uma única base de código com módulos e isolamento por empresa; não criar um bot independente por contrato. Atendimento no WhatsApp oficial, painel web para operadores, intervenção humana sempre disponível.

## Roadmap — executar um marco por vez
| Marco | Entrega | Critério de saída |
|---|---|---|
| 01 | Arquitetura, requisitos, repositório privado, ambiente local, Docker, configuração de exemplo | Ambiente reproduzível e dados fictícios; nenhum segredo no Git |
| 02 | Base FastAPI/PostgreSQL, autenticação, empresas, usuários, permissões | Testes de isolamento entre empresas e acesso por função |
| 03 | Motor de conversas e estados, catálogo/serviços, filas, auditoria | Fluxos determinísticos, recuperação de sessão, mensagens duplicadas tratadas |
| 04 | Meta Cloud API em sandbox, webhook HTTPS, assinatura e envio | Mensagem de teste recebida e respondida; deduplicação, opt-in, janela e templates avaliados |
| 05 | Módulo alimentação: carrinho, adicionais, disponibilidade, entrega/retirada, taxa por região, cupons de desconto opcionais no fechamento | Pedidos completos e totais validados; fora de área tratado; cupons válidos, expirados e limites testados |
| 06 | Módulo serviços/reparos: chamado, fotos, triagem, orçamento, aprovação, OS, agenda | Ciclo completo com aprovação humana; anexos privados; sem diagnóstico inventado |
| 07 | Painel web responsivo, gestão de catálogo, filas, responsáveis, status, atendimento humano | Operador finaliza pedidos e chamados; cliente recebe atualização simulada |
| 08 | Pix por conta do estabelecimento, sandbox, webhook, conciliação, cancelamento | Valor e identificador conferidos no provedor; idempotência; nenhum comprovante aceito como confirmação |
| 09 | Logística, endereços, agenda, notificações, relatórios e custos | Regras editáveis; falhas de integração tratadas; alertas e métricas |
| 10 | Produção: hospedagem autorizada, TLS, segredos, backups, LGPD, segurança, restauração | Testes de carga, isolamento, restauração, revisão de privacidade e resposta a incidentes |
| 11 | Pilotos: 1 negócio alimentar e 1 de manutenção, autorizados | Treinamento, aceite, monitoramento, feedback, custo por cliente e fluxo manual de contingência |
| 12 | Onboarding replicável, contratos, precificação, documentação, suporte, expansão | Homologação, margem positiva, critérios comerciais e operacionais aprovados |

## Cupons promocionais — requisito complementar (Marco 05, integração Marco 08)

- Cada estabelecimento poderá habilitar ou desabilitar cupons e cadastrar seus próprios códigos pelo painel (Marco 07).
- Antes de escolher a forma de pagamento, perguntar opcionalmente se o cliente possui cupom; permitir pular. Mostrar subtotal, desconto, frete e total final para confirmação.
- Regras configuráveis: desconto percentual ou fixo, pedido mínimo, produtos/serviços elegíveis e primeira compra opcional. Por padrão não cumulativo e não aplicável ao frete.
- Validade independente por data/hora de início e término (fuso do estabelecimento), número total de resgates e limite por cliente. Permitir combinar condições: encerra ao primeiro limite atingido; desativação manual a qualquer momento. Sem limite de data ou de usos somente mediante opção explícita do estabelecimento. Exibir contagem de resgates restantes e status programado/ativo/expirado/esgotado/desativado; não consumir cupom inválido. Definir política de reserva, expiração e restituição em cancelamentos e testar concorrência.
- Validar exclusivamente no servidor, por empresa, com valores em centavos; impedir total negativo, reutilização indevida e concorrência; reservar/resgatar de forma transacional e definir liberação em cancelamentos conforme política.
- Registrar auditoria e métricas sem expor dados pessoais; não confirmar pagamentos por comprovante. Ao integrar Pix, gerar cobrança somente após o total final confirmado. Expandir para orçamentos e serviços no Marco 06 quando aplicável.
- Sem custos de terceiros para o motor de cupons; funcionalidade planejada, não disponível em produção.

## Guia de implantação desde zero (planejado)
- Kaio: criar/autorizar conta GitHub e repositório privado `vinculum`, Meta Developers/Business Portfolio, escolher número de teste e depois número comercial, confirmar permissões e verificações oficiais. Assistente: preparar código, instruções de cliques, variáveis de ambiente sem valores reais, Docker, testes e scripts.
- Meta: começar no número de teste, nunca migrar linha de cliente sem autorização; validar Embedded Signup/Coexistence e requisitos de fornecedor de tecnologia antes de conectar empresas. Não usar bots não oficiais do WhatsApp Web. Janela de atendimento, templates, tarifas e limites devem ser confirmados na documentação oficial.
- Infraestrutura: servidor ou PaaS com HTTPS e armazenamento persistente; separar homologação e produção. PostgreSQL; fila persistente; segredo só em cofre/variáveis protegidas. Usar motor próprio como padrão; n8n somente se licença comercial permitir. GitHub Pages apenas para apresentação técnica sem operação comercial. 
- Pagamento: conta e recebimento do estabelecimento; API Pix por provedor autorizado, webhook autenticado e consulta do status real no provedor. Não armazenar cartões. Confirmar requisitos e tarifas antes de produção.
- Implantação por cliente: autorização e contrato, conta/número oficial, cadastro de catálogo e serviços, preços/horários/área, regras de frete/agendamento/SLA, dados de pagamento, papéis, templates, teste ponta a ponta, treinamento e aceite. Dados reais só após segurança e privacidade aprovadas.
- Segurança: minimização e retenção, isolamento, acesso por papel, revogação, anexos privados, backups restauráveis, trilhas de auditoria, atendimento humano, limites, proteção de webhooks e prevenção de duplicidade.
- Preço: em validação interna, não publicar tabela nem prometer gratuidade. Calcular custo fixo, consumo de API, suporte, impostos e margem antes de ofertar.

## Referências oficiais
- https://developers.facebook.com/docs/whatsapp/
- https://business.facebook.com/
- https://www.mercadopago.com.br/developers/pt
- https://docs.github.com/pt/pages/getting-started-with-github-pages/github-pages-limits

## Política de investimento — desenvolvimento a custo adicional zero

Usar ferramentas gratuitas, execução local, dados fictícios e sandboxes oficiais dentro das cotas gratuitas confirmadas. Sem VPS pago, domínio pago, assinaturas de terceiros, saldo de API, cobrança de cartão ou upgrade automático sem autorização explícita. Quando um serviço exigir cobrança, bloquear a integração real e usar mock local; registrar alternativa, limites e custo previsto. Custos de produção, tarifas Meta/Pix, hospedagem e licenças serão avaliados somente após validação e aprovação. Cliente pode consultar assinatura desde o pré-lançamento, mas ativação depende da homologação. Não prometer operação real gratuita indefinidamente.

## Próxima sessão
Marco 01/12: fundação local entregue; aceite do repositório privado e Docker pendente. Em 06/12/2026, backup original conferido e 21 testes locais reexecutados com sucesso. Repositório privado não encontrado pela conexão; concluir configuração e aceite antes de iniciar Marco 02. Incluir contrato, SLA, termos e privacidade antes do primeiro piloto. Não ativar cobrança, números reais, deploy comercial ou publicar credenciais. 
