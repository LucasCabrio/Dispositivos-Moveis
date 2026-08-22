const now = new Date('2026-08-22T13:40:00.000Z').toISOString();

export const demoContacts = [
  { id: 'c-marina', name: 'Marina Costa', phone: '(11) 98888-1010', initials: 'MC', color: '#E67EA4', online: true, createdAt: now },
  { id: 'c-rafael', name: 'Rafael Mendes', phone: '(21) 97777-2020', initials: 'RM', color: '#E3A04A', online: false, createdAt: now },
  { id: 'c-ana', name: 'Ana Beatriz', phone: '(31) 96666-3030', initials: 'AB', color: '#8B7BEF', online: true, createdAt: now },
  { id: 'c-gabriel', name: 'Gabriel Souza', phone: '(41) 95555-4040', initials: 'GS', color: '#38A98C', online: false, createdAt: now },
  { id: 'c-leo', name: 'Leo Martins', phone: '(51) 94444-5050', initials: 'LM', color: '#57A7E5', online: true, createdAt: now },
  { id: 'c-julia', name: 'Julia Rocha', phone: '(62) 93333-6060', initials: 'JR', color: '#675FE8', online: false, createdAt: now },
];

export const demoLists = [
  {
    id: 'l-vip',
    name: 'Clientes VIP',
    description: 'Novidades e acesso antecipado',
    contactIds: ['c-marina', 'c-ana', 'c-julia'],
    color: '#675FE8',
    createdAt: now,
    historyIds: ['t-demo-vip'],
  },
  {
    id: 'l-sales',
    name: 'Equipe de vendas',
    description: 'Avisos rapidos e metas da equipe',
    contactIds: ['c-rafael', 'c-gabriel', 'c-leo'],
    color: '#F0A04B',
    createdAt: now,
    historyIds: [],
  },
  {
    id: 'l-news',
    name: 'Novidades da semana',
    description: 'Resumo semanal da comunidade',
    contactIds: ['c-marina', 'c-rafael', 'c-ana', 'c-gabriel', 'c-leo', 'c-julia'],
    color: '#20AF91',
    createdAt: now,
    historyIds: [],
  },
];

export const demoConversations = [
  {
    id: 'conv-c-marina',
    contactId: 'c-marina',
    unread: 2,
    messages: [
      { id: 'm-1', text: 'Perfeito, muito obrigada!', direction: 'received', createdAt: '2026-08-22T14:06:00.000Z' },
      {
        id: 'm-demo-vip-c-marina',
        text: 'A colecao de inverno ja chegou. Passe na loja esta semana para conferir as novidades.',
        direction: 'sent',
        createdAt: '2026-08-22T13:42:00.000Z',
        broadcastId: 't-demo-vip',
      },
    ],
  },
  {
    id: 'conv-c-rafael',
    contactId: 'c-rafael',
    unread: 0,
    messages: [
      { id: 'm-2', text: 'Audio recebido - 0:36', direction: 'received', createdAt: '2026-08-22T12:48:00.000Z' },
    ],
  },
  {
    id: 'conv-c-ana',
    contactId: 'c-ana',
    unread: 0,
    messages: [
      { id: 'm-3', text: 'Nos vemos amanha.', direction: 'received', createdAt: '2026-08-21T18:30:00.000Z' },
      {
        id: 'm-demo-vip-c-ana',
        text: 'A colecao de inverno ja chegou. Passe na loja esta semana para conferir as novidades.',
        direction: 'sent',
        createdAt: '2026-08-22T13:42:00.000Z',
        broadcastId: 't-demo-vip',
      },
    ],
  },
  {
    id: 'conv-c-gabriel',
    contactId: 'c-gabriel',
    unread: 0,
    messages: [
      { id: 'm-4', text: 'O arquivo ficou otimo.', direction: 'received', createdAt: '2026-08-19T15:11:00.000Z' },
    ],
  },
  {
    id: 'conv-c-leo',
    contactId: 'c-leo',
    unread: 5,
    messages: [
      { id: 'm-5', text: 'Enviei a nova apresentacao.', direction: 'received', createdAt: '2026-08-22T13:21:00.000Z' },
    ],
  },
  {
    id: 'conv-c-julia',
    contactId: 'c-julia',
    unread: 0,
    messages: [
      {
        id: 'm-demo-vip-c-julia',
        text: 'A colecao de inverno ja chegou. Passe na loja esta semana para conferir as novidades.',
        direction: 'sent',
        createdAt: '2026-08-22T13:42:00.000Z',
        broadcastId: 't-demo-vip',
      },
    ],
  },
];

export const demoTransmissions = [
  {
    id: 't-demo-vip',
    text: 'A colecao de inverno ja chegou. Passe na loja esta semana para conferir as novidades.',
    listIds: ['l-vip'],
    contactIds: ['c-marina', 'c-ana', 'c-julia'],
    recipientIds: ['c-marina', 'c-ana', 'c-julia'],
    createdAt: '2026-08-22T13:42:00.000Z',
    statuses: {
      'c-marina': { delivered: true, opened: true },
      'c-ana': { delivered: true, opened: true },
      'c-julia': { delivered: true, opened: false },
    },
  },
];

export const demoSettings = {
  compactMode: false,
};

export function createDemoState() {
  return {
    contacts: demoContacts,
    lists: demoLists,
    conversations: demoConversations,
    transmissions: demoTransmissions,
    settings: demoSettings,
  };
}
