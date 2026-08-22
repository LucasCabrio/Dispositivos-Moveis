import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';

import { createDemoState } from '../data';
import { loadStoredState, resetStoredState, saveStoredState } from '../services/storage';
import {
  buildDeterministicStatuses,
  createId,
  getInitials,
  normalizePhone,
  unique,
} from '../utils';

const AppContext = createContext(null);

function upsertConversation(conversations, contactId, message) {
  const existing = conversations.find((conversation) => conversation.contactId === contactId);
  if (!existing) {
    return [
      ...conversations,
      {
        id: `conv-${contactId}`,
        contactId,
        unread: 0,
        messages: [message],
      },
    ];
  }
  return conversations.map((conversation) =>
    conversation.contactId === contactId
      ? { ...conversation, messages: [...conversation.messages, message] }
      : conversation
  );
}

function reducer(state, action) {
  switch (action.type) {
    case 'hydrate':
      return action.payload;

    case 'addContact': {
      const contact = {
        ...action.payload,
        id: createId('c'),
        initials: getInitials(action.payload.name),
        color: action.payload.color || '#675FE8',
        online: Boolean(action.payload.online),
        createdAt: new Date().toISOString(),
      };
      return { ...state, contacts: [...state.contacts, contact] };
    }

    case 'updateContact':
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.payload.id
            ? { ...contact, ...action.payload, initials: getInitials(action.payload.name) }
            : contact
        ),
      };

    case 'deleteContacts': {
      const deleted = action.payload;
      return {
        ...state,
        contacts: state.contacts.filter((contact) => !deleted.includes(contact.id)),
        lists: state.lists.map((list) => ({
          ...list,
          contactIds: list.contactIds.filter((id) => !deleted.includes(id)),
        })).filter((list) => list.contactIds.length > 0),
        conversations: state.conversations.filter((conversation) => !deleted.includes(conversation.contactId)),
      };
    }

    case 'saveList': {
      const list = {
        id: action.payload.id || createId('l'),
        name: action.payload.name.trim(),
        description: action.payload.description.trim(),
        contactIds: action.payload.contactIds,
        color: action.payload.color || '#675FE8',
        createdAt: action.payload.createdAt || new Date().toISOString(),
        historyIds: action.payload.historyIds || [],
      };
      const exists = state.lists.some((entry) => entry.id === list.id);
      return {
        ...state,
        lists: exists
          ? state.lists.map((entry) => (entry.id === list.id ? { ...entry, ...list } : entry))
          : [...state.lists, list],
      };
    }

    case 'deleteList':
      return {
        ...state,
        lists: state.lists.filter((list) => list.id !== action.payload),
      };

    case 'sendIndividual': {
      const message = {
        id: createId('m'),
        text: action.payload.text,
        direction: 'sent',
        createdAt: new Date().toISOString(),
      };
      return {
        ...state,
        conversations: upsertConversation(state.conversations, action.payload.contactId, message),
      };
    }

    case 'sendBroadcast': {
      const listContactIds = state.lists
        .filter((list) => action.payload.listIds.includes(list.id))
        .flatMap((list) => list.contactIds);
      const recipientIds = unique([...listContactIds, ...action.payload.contactIds]);
      const createdAt = new Date().toISOString();
      const transmission = {
        id: createId('t'),
        text: action.payload.text,
        listIds: action.payload.listIds,
        contactIds: action.payload.contactIds,
        recipientIds,
        createdAt,
        statuses: buildDeterministicStatuses(recipientIds, action.payload.text),
      };
      const conversations = recipientIds.reduce((current, contactId) => {
        const message = {
          id: createId('m'),
          text: action.payload.text,
          direction: 'sent',
          createdAt,
          broadcastId: transmission.id,
        };
        return upsertConversation(current, contactId, message);
      }, state.conversations);
      return {
        ...state,
        transmissions: [transmission, ...state.transmissions],
        lists: state.lists.map((list) =>
          action.payload.listIds.includes(list.id)
            ? { ...list, historyIds: [transmission.id, ...(list.historyIds || [])] }
            : list
        ),
        conversations,
      };
    }

    case 'toggleCompactMode':
      return {
        ...state,
        settings: { ...state.settings, compactMode: !state.settings.compactMode },
      };

    case 'resetDemo':
      return createDemoState();

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, createDemoState());
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    loadStoredState()
      .then((stored) => {
        if (active) dispatch({ type: 'hydrate', payload: stored });
      })
      .finally(() => {
        if (active) {
          setReady(true);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (ready) saveStoredState(state);
  }, [ready, state]);

  async function resetDemoData() {
    const demo = await resetStoredState();
    dispatch({ type: 'hydrate', payload: demo });
  }

  const value = useMemo(
    () => ({
      ...state,
      loading,
      dispatch,
      resetDemoData,
      contactById: (id) => state.contacts.find((contact) => contact.id === id),
      listById: (id) => state.lists.find((list) => list.id === id),
      transmissionById: (id) => state.transmissions.find((transmission) => transmission.id === id),
      phoneExists: (phone, ignoreId) =>
        state.contacts.some((contact) => contact.id !== ignoreId && normalizePhone(contact.phone) === normalizePhone(phone)),
    }),
    [loading, state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppData() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppData deve ser usado dentro de AppProvider');
  }
  return context;
}
