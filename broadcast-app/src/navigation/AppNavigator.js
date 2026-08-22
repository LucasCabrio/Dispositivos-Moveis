import { useState } from 'react';

import {
  BroadcastDetailScreen,
  BroadcastsScreen,
  ChatScreen,
  ComposerScreen,
  ContactFormScreen,
  ContactsScreen,
  InboxScreen,
  ListEditorScreen,
  SettingsScreen,
} from '../screens';

export function AppNavigator() {
  const [route, setRoute] = useState({ name: 'inbox' });

  function navigate(name, params = {}) {
    setRoute({ name, params });
  }

  const screenProps = { navigate };

  if (route.name === 'broadcasts') return <BroadcastsScreen {...screenProps} />;
  if (route.name === 'contacts') return <ContactsScreen {...screenProps} />;
  if (route.name === 'settings') return <SettingsScreen {...screenProps} />;
  if (route.name === 'chat') return <ChatScreen {...screenProps} contactId={route.params.contactId} />;
  if (route.name === 'contactForm') return <ContactFormScreen {...screenProps} contactId={route.params.contactId} />;
  if (route.name === 'listEditor') return <ListEditorScreen {...screenProps} listId={route.params.listId} />;
  if (route.name === 'composer') {
    return (
      <ComposerScreen
        {...screenProps}
        listId={route.params.listId}
        contactId={route.params.contactId}
      />
    );
  }
  if (route.name === 'broadcastDetail') {
    return <BroadcastDetailScreen {...screenProps} transmissionId={route.params.transmissionId} listId={route.params.listId} />;
  }
  return <InboxScreen {...screenProps} />;
}
