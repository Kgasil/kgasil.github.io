'use strict';

const sale = (name, product, price) => ({
  name, intro:'Faça um pedido fictício e acompanhe a confirmação e o pagamento no painel.',
  opening:'Olá! Posso ajudar você a fazer um pedido?',
  steps:[
    ['Quero pedir '+product, 'Você escolheu '+product+' por '+price+'. Posso confirmar para retirada?', null],
    ['Confirmar pedido', 'Pedido confirmado. A cobrança fictícia está aguardando Pix.', ['Pedido confirmado', product+' · '+price+' · Aguardando Pix']],
    ['Simular confirmação do Pix', 'O provedor simulado confirmou o pagamento. O pedido já está disponível para preparo ou separação.', ['Pix conciliado', product+' · '+price+' · Pago']],
  ],
});

const appointment = (name, service, team) => ({
  name, intro:'Peça um horário, escolha uma opção e confirme pelo atendimento de exemplo.',
  opening:'Olá! Qual serviço gostaria de agendar?',
  steps:[
    ['Quero agendar '+service, 'Tenho um horário amanhã às 10h com '+team+'. Serve para você?', null],
    ['Escolher amanhã às 10h', 'Posso confirmar '+service+' para amanhã às 10h?', ['Horário escolhido', service+' · Aguardando confirmação']],
    ['Confirmar horário', 'Pronto. Seu horário de exemplo está confirmado.', ['Agendamento confirmado', service+' · Amanhã às 10h · '+team]],
  ],
});

const segments = {
  food:sale('Pizzaria Aurora','uma pizza de calabresa','R$ 35,90'),
  retail:sale('Casa Ipê Utilidades','uma garrafa térmica','R$ 89,90'),
  workshop:appointment('Oficina Horizonte','revisão preventiva','Equipe técnica'),
  maintenance:appointment('Prumo Serviços Gerais','revisão elétrica','Equipe de campo'),
  beauty:appointment('Estúdio Lavanda','corte e finalização','Equipe do estúdio'),
};

const plans = {
  painel:{
    name:'Painel · venda manual',intro:'Você está no balcão. Registre a venda e veja o pedido aparecer na operação.',
    opening:'O caixa está aberto para a venda de exemplo.',
    steps:[
      ['Adicionar garrafa térmica', 'Um item foi incluído por R$ 89,90.', ['Carrinho em revisão','1 × Garrafa térmica']],
      ['Revisar o total', 'Confira a venda de R$ 89,90 antes de registrar.', ['Venda pronta para confirmar','Total R$ 89,90']],
      ['Registrar venda fictícia', 'Venda registrada pelo operador.', ['Venda registrada','Pedido #1045 · R$ 89,90']],
    ],
  },
  essencial:{...segments.beauty,name:'Essencial · atendimento automático'},
  professional:{
    name:'Professional · relacionamento',intro:'Teste como a equipe pode conferir autorizações antes de preparar uma oferta.',
    opening:'Existem três clientes fictícios na lista. Dois autorizaram ofertas.',
    steps:[
      ['Filtrar clientes com autorização', 'A lista mantém Ana e Bruno, que autorizaram ofertas.', ['Público selecionado','2 clientes autorizados']],
      ['Preparar uma oferta de exemplo', 'A oferta foi preparada para a lista selecionada.', ['Oferta em rascunho','2 destinatários fictícios · 0 envios']],
      ['Conferir o rascunho', 'O rascunho ficou disponível para revisão dentro da demonstração.', ['Pronto para revisar','A autorização de cada cliente é preservada']],
    ],
  },
  business:{
    name:'Business · fila de entregas',intro:'Atribua um pedido fictício e acompanhe o avanço da entrega.',
    opening:'O pedido #1043 está pronto e aguardando um entregador.',
    steps:[
      ['Escolher Rafael', 'Rafael tem disponibilidade para atender este pedido de exemplo.', ['Entregador selecionado','Pedido #1043 · Aguardando atribuição']],
      ['Confirmar atribuição', 'Pedido atribuído a Rafael.', ['Entrega atribuída','Pedido #1043 · Rafael']],
      ['Registrar saída', 'A equipe agora vê esse pedido em rota.', ['Em rota','Pedido #1043 · Rafael']],
    ],
  },
  enterprise:{
    name:'Enterprise · duas operações',intro:'Explore exemplos de empresas diferentes. O escopo de cada implantação é definido na proposta.',
    opening:'Escolha a rotina de um estabelecimento fictício.',
    steps:[],
    branches:[['Restaurante · pedidos','?segment=food'],['Oficina · agenda','?segment=workshop']],
  },
};

const query = new URLSearchParams(location.search);
const plan = query.get('plano');
const segment = query.get('segment');
const scenario = Object.hasOwn(plans, plan) ? plans[plan]
  : Object.hasOwn(segments, segment) ? segments[segment] : segments.food;
const log = document.getElementById('demo-log');
const actions = document.getElementById('demo-actions');
const result = document.getElementById('demo-result');
const reset = document.getElementById('demo-reset');
let index = 0;

document.getElementById('demo-title').textContent = scenario.name;
document.getElementById('demo-intro').textContent = scenario.intro;
document.title = scenario.name + ' | Vinculum';

function addMessage(kind, value) {
  const li = document.createElement('li');
  li.className = kind;
  li.textContent = value;
  log.append(li);
}

function showAction(focus = false) {
  actions.replaceChildren();
  if (scenario.branches) {
    for (const [label, href] of scenario.branches) {
      const link = document.createElement('a');
      link.href = href;
      link.className = 'button button-gold';
      link.textContent = label;
      actions.append(link);
    }
  } else if (scenario.steps[index]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-gold';
    button.textContent = scenario.steps[index][0];
    button.addEventListener('click', advance, {once:true});
    actions.append(button);
  }
  if (focus) (actions.firstElementChild || reset).focus({preventScroll:true});
}

function advance() {
  const [choice, reply, status] = scenario.steps[index++];
  addMessage('visitor', choice);
  addMessage('assistant', reply);
  if (status) {
    const title = document.createElement('strong');
    const details = document.createElement('p');
    title.textContent = status[0];
    details.textContent = status[1];
    result.replaceChildren(title,details);
  }
  showAction(true);
}

function restart(focus = false) {
  index = 0;
  log.replaceChildren();
  addMessage('assistant',scenario.opening);
  result.textContent = 'O registro aparece aqui ao avançar.';
  showAction(focus);
}

reset.addEventListener('click',()=>restart(true));
restart();
