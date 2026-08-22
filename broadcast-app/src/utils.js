export function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] || '?';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return `${first}${last}`.toUpperCase();
}

export function formatTime(value) {
  if (!value) return '';
  const date = new Date(value);
  const today = new Date();
  const sameDay = date.toDateString() === today.toDateString();
  if (sameDay) {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

export function formatDateTime(value) {
  if (!value) return '';
  return new Date(value).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function sortByLatestMessage(conversations) {
  return [...conversations].sort((a, b) => {
    const aDate = a.messages.at(-1)?.createdAt || '';
    const bDate = b.messages.at(-1)?.createdAt || '';
    return new Date(bDate).getTime() - new Date(aDate).getTime();
  });
}

export function normalizePhone(phone) {
  return phone.replace(/[^\d+]/g, '');
}

export function unique(values) {
  return [...new Set(values)];
}

export function buildDeterministicStatuses(contactIds, text) {
  return contactIds.reduce((statuses, contactId, index) => {
    const checksum = `${contactId}${text}`.split('').reduce((sum, char) => sum + char.charCodeAt(0), index);
    const delivered = checksum % 13 !== 0;
    statuses[contactId] = {
      delivered,
      opened: delivered && checksum % 4 !== 0,
    };
    return statuses;
  }, {});
}

export function countTransmission(transmission) {
  const statuses = Object.values(transmission?.statuses || {});
  const delivered = statuses.filter((entry) => entry.delivered).length;
  const opened = statuses.filter((entry) => entry.opened).length;
  const total = transmission?.recipientIds?.length || 0;
  return {
    total,
    delivered,
    opened,
    openRate: delivered ? Math.round((opened / delivered) * 100) : 0,
  };
}
