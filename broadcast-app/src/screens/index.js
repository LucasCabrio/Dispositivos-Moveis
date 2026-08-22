import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import appInfo from '../../package.json';
import { Avatar, BottomNav, BrandHeader, Checkbox, EmptyState, IconButton, SearchBox } from '../components/ui';
import { useAppData } from '../context/AppContext';
import { colors } from '../theme';
import { styles } from '../theme/styles';
import { countTransmission, formatDateTime, formatTime, getInitials, normalizePhone, sortByLatestMessage, unique } from '../utils';

const palette = ['#675FE8', '#F0A04B', '#20AF91', '#E67EA4', '#57A7E5', '#38A98C'];

function ContactRow({ contact, selected, onPress, onLongPress, right }) {
  return (
    <TouchableOpacity style={styles.chatRow} onPress={onPress} onLongPress={onLongPress}>
      <Avatar {...contact} />
      <View style={styles.chatCopy}>
        <View style={styles.rowTopline}>
          <Text style={styles.chatName}>{contact.name}</Text>
          {right}
        </View>
        <Text style={styles.chatMessage}>{contact.phone}</Text>
      </View>
      {selected !== undefined && <Checkbox selected={selected} />}
    </TouchableOpacity>
  );
}

function BackHeader({ title, subtitle, onBack, action }) {
  return (
    <View style={styles.detailHeader}>
      <IconButton onPress={onBack}>‹</IconButton>
      <View style={styles.composerHeaderCopy}>
        <Text style={styles.detailTitle}>{title}</Text>
        {!!subtitle && <Text style={styles.detailSubtitle}>{subtitle}</Text>}
      </View>
      {action}
    </View>
  );
}

function MissingScreen({ navigate, title = 'Registro nao encontrado' }) {
  return (
    <View style={styles.screen}>
      <BackHeader title={title} onBack={() => navigate('inbox')} />
      <EmptyState text="Os dados locais podem ter sido alterados. Volte e tente novamente." />
    </View>
  );
}

export function InboxScreen({ navigate }) {
  const { contacts, conversations } = useAppData();
  const [search, setSearch] = useState('');
  const [searching, setSearching] = useState(false);
  const rows = useMemo(() => {
    const byContact = new Map(contacts.map((contact) => [contact.id, contact]));
    return sortByLatestMessage(conversations)
      .map((conversation) => ({ conversation, contact: byContact.get(conversation.contactId), last: conversation.messages[conversation.messages.length - 1] }))
      .filter((row) => row.contact)
      .filter((row) => `${row.contact.name} ${row.contact.phone} ${row.last?.text || ''}`.toLowerCase().includes(search.toLowerCase()));
  }, [contacts, conversations, search]);

  return (
    <View style={styles.screen}>
      <BrandHeader onSearch={() => setSearching((value) => !value)} />
      <View style={styles.pageTitleRow}>
        <View>
          <Text style={styles.eyebrow}>BOM DIA</Text>
          <Text style={styles.pageTitle}>Mensagens</Text>
        </View>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileText}>LM</Text>
          <View style={styles.profileStatus} />
        </View>
      </View>
      {searching && <SearchBox value={search} onChangeText={setSearch} placeholder="Buscar conversa" />}
      <View style={styles.broadcastBanner}>
        <View style={styles.bannerIcon}><Text style={styles.bannerIconText}>◁</Text></View>
        <TouchableOpacity style={styles.bannerCopy} onPress={() => navigate('broadcasts')}>
          <Text style={styles.bannerTitle}>Transmissões</Text>
          <Text style={styles.bannerSubtitle}>Envie uma mensagem individual para vários contatos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigate('broadcasts')}><Text style={styles.chevron}>›</Text></TouchableOpacity>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recentes</Text>
        <Text style={styles.sectionMeta}>{rows.length} conversas</Text>
      </View>
      <FlatList
        data={rows}
        keyExtractor={(item) => item.conversation.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.chatRow} onPress={() => navigate('chat', { contactId: item.contact.id })}>
            <Avatar {...item.contact} />
            <View style={styles.chatCopy}>
              <View style={styles.rowTopline}>
                <Text style={styles.chatName}>{item.contact.name}</Text>
                <Text style={[styles.chatTime, item.conversation.unread > 0 && styles.chatTimeUnread]}>{formatTime(item.last?.createdAt)}</Text>
              </View>
              <View style={styles.rowTopline}>
                <Text style={styles.chatMessage} numberOfLines={1}>{item.last?.broadcastId ? 'Transmissão: ' : ''}{item.last?.text}</Text>
                {item.conversation.unread > 0 && <View style={styles.unreadBadge}><Text style={styles.unreadText}>{item.conversation.unread}</Text></View>}
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<EmptyState text="Nenhuma conversa encontrada." />}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigate('composer')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
      <BottomNav active="inbox" onChange={navigate} />
    </View>
  );
}

export function BroadcastsScreen({ navigate }) {
  const { contacts, lists, transmissions } = useAppData();
  const totals = useMemo(() => {
    const uniqueContacts = unique(lists.flatMap((list) => list.contactIds)).length;
    const opened = transmissions.reduce((sum, item) => sum + countTransmission(item).opened, 0);
    const total = transmissions.reduce((sum, item) => sum + countTransmission(item).total, 0);
    return { uniqueContacts, opened, total };
  }, [lists, transmissions]);

  return (
    <View style={styles.screen}>
      <BrandHeader title="Transmissões" showSearch={false} />
      <View style={styles.pageTitleRow}>
        <View>
          <Text style={styles.eyebrow}>ALCANCE MAIS PESSOAS</Text>
          <Text style={styles.pageTitle}>Transmissões</Text>
        </View>
        <TouchableOpacity style={styles.primaryButton} onPress={() => navigate('listEditor')}>
          <Text style={styles.primaryButtonText}>+ Lista</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.insightCard}>
        <View style={styles.insightTopline}>
          <View>
            <Text style={styles.insightLabel}>ALCANCE TOTAL</Text>
            <Text style={styles.insightValue}>{totals.uniqueContacts}</Text>
          </View>
          <View style={styles.trendPill}><Text style={styles.trendText}>{transmissions.length} envios</Text></View>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressValue, { width: `${totals.total ? Math.round((totals.opened / totals.total) * 100) : 0}%` }]} />
        </View>
        <Text style={styles.insightFooter}>{totals.opened} mensagens abertas no histórico local</Text>
      </View>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Suas listas</Text>
        <Text style={styles.sectionMeta}>{lists.length} ativas</Text>
      </View>
      <ScrollView contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false}>
        {lists.map((item) => {
          const lastTransmission = transmissions.find((transmission) => transmission.listIds.includes(item.id));
          return (
            <TouchableOpacity key={item.id} style={[styles.card, styles.cardRow]} onPress={() => navigate('broadcastDetail', { listId: item.id, transmissionId: lastTransmission?.id })}>
              <Avatar initials={getInitials(item.name)} color={item.color} size={52} />
              <View style={styles.cardCopy}>
                <View style={styles.rowTopline}>
                  <Text style={styles.chatName}>{item.name}</Text>
                  <Text style={styles.chatTime}>{formatTime(lastTransmission?.createdAt || item.createdAt)}</Text>
                </View>
                <Text style={styles.metaAccent}>{item.contactIds.length.toLocaleString('pt-BR')} destinatários</Text>
                <Text style={styles.chatMessage} numberOfLines={1}>{lastTransmission?.text || item.description || 'Lista pronta para receber uma transmissão.'}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
        {!lists.length && <EmptyState text="Nenhuma lista criada ainda." />}
        <TouchableOpacity style={styles.createListCard} onPress={() => navigate('listEditor')}>
          <View style={styles.createListIcon}><Text style={styles.createListPlus}>+</Text></View>
          <View>
            <Text style={styles.chatName}>Criar nova lista</Text>
            <Text style={styles.chatMessage}>{contacts.length} contatos disponíveis</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <TouchableOpacity style={styles.fab} onPress={() => navigate('composer')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
      <BottomNav active="broadcasts" onChange={navigate} />
    </View>
  );
}

export function ContactsScreen({ navigate }) {
  const { contacts, dispatch } = useAppData();
  const [search, setSearch] = useState('');
  const [selecting, setSelecting] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const visible = contacts.filter((contact) => `${contact.name} ${contact.phone}`.toLowerCase().includes(search.toLowerCase()));

  function toggle(id) {
    setSelectedIds((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  }

  function confirmDelete(ids) {
    Alert.alert('Excluir contato', `Deseja excluir ${ids.length} contato(s)? As conversas e listas relacionadas serão atualizadas.`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          dispatch({ type: 'deleteContacts', payload: ids });
          setSelectedIds([]);
          setSelecting(false);
        },
      },
    ]);
  }

  return (
    <View style={styles.screen}>
      <BrandHeader title="Contatos" onSearch={() => {}} showSearch={false} />
      <View style={styles.pageTitleRow}>
        <View>
          <Text style={styles.eyebrow}>AGENDA LOCAL</Text>
          <Text style={styles.pageTitle}>Contatos</Text>
        </View>
        <TouchableOpacity style={styles.primaryButton} onPress={() => navigate('contactForm')}>
          <Text style={styles.primaryButtonText}>+ Novo</Text>
        </TouchableOpacity>
      </View>
      <SearchBox value={search} onChangeText={setSearch} placeholder="Buscar por nome ou telefone" />
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{selecting ? `${selectedIds.length} selecionados` : 'Todos'}</Text>
        <TouchableOpacity onPress={() => { setSelecting((value) => !value); setSelectedIds([]); }}>
          <Text style={styles.sectionMeta}>{selecting ? 'Cancelar' : 'Selecionar'}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ContactRow
            contact={item}
            selected={selecting ? selectedIds.includes(item.id) : undefined}
            onLongPress={() => { setSelecting(true); toggle(item.id); }}
            onPress={() => selecting ? toggle(item.id) : navigate('contactForm', { contactId: item.id })}
          />
        )}
        ListEmptyComponent={<EmptyState text="Nenhum contato encontrado." />}
      />
      {selecting && selectedIds.length > 0 && (
        <TouchableOpacity style={[styles.fab, { backgroundColor: colors.danger }]} onPress={() => confirmDelete(selectedIds)}>
          <Text style={styles.fabText}>×</Text>
        </TouchableOpacity>
      )}
      <BottomNav active="contacts" onChange={navigate} />
    </View>
  );
}

export function ContactFormScreen({ navigate, contactId }) {
  const { contacts, phoneExists, dispatch } = useAppData();
  const existing = contacts.find((contact) => contact.id === contactId);
  const [name, setName] = useState(existing?.name || '');
  const [phone, setPhone] = useState(existing?.phone || '');
  const [online, setOnline] = useState(Boolean(existing?.online));
  const [color, setColor] = useState(existing?.color || palette[0]);

  function save() {
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (cleanName.length < 3) return Alert.alert('Nome inválido', 'Informe um nome com pelo menos 3 caracteres.');
    if (normalizePhone(cleanPhone).length < 10) return Alert.alert('Telefone inválido', 'Informe um telefone com DDD.');
    if (phoneExists(cleanPhone, existing?.id)) return Alert.alert('Telefone duplicado', 'Já existe um contato com este telefone.');
    dispatch({ type: existing ? 'updateContact' : 'addContact', payload: { ...existing, name: cleanName, phone: cleanPhone, online, color } });
    navigate('contacts');
  }

  function deleteOne() {
    Alert.alert('Excluir contato', 'Deseja excluir este contato?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => { dispatch({ type: 'deleteContacts', payload: [existing.id] }); navigate('contacts'); } },
    ]);
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <BackHeader title={existing ? 'Editar contato' : 'Novo contato'} subtitle="Dados salvos localmente" onBack={() => navigate('contacts')} />
      <ScrollView contentContainerStyle={styles.scrollBody} keyboardShouldPersistTaps="handled">
        <Text style={styles.fieldLabel}>NOME</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nome do contato" placeholderTextColor={colors.muted} />
        <Text style={[styles.fieldLabel, { marginTop: 18 }]}>TELEFONE</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="(00) 00000-0000" keyboardType="phone-pad" placeholderTextColor={colors.muted} />
        <Text style={[styles.fieldLabel, { marginTop: 18 }]}>COR DO AVATAR</Text>
        <View style={styles.pillRow}>
          {palette.map((entry) => (
            <TouchableOpacity key={entry} onPress={() => setColor(entry)} style={[styles.checkbox, { backgroundColor: entry, borderColor: color === entry ? colors.text : entry }]}>
              {color === entry && <Text style={styles.checkboxTick}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={[styles.statusLine, { marginTop: 20 }]} onPress={() => setOnline((value) => !value)}>
          <View>
            <Text style={styles.statusText}>Status online</Text>
            <Text style={styles.statusMeta}>Indicador visual usado nas conversas</Text>
          </View>
          <Checkbox selected={online} />
        </TouchableOpacity>
        <View style={styles.formActions}>
          {existing && <TouchableOpacity style={[styles.dangerButton, styles.flexButton]} onPress={deleteOne}><Text style={styles.dangerButtonText}>Excluir</Text></TouchableOpacity>}
          <TouchableOpacity style={[styles.primaryButton, styles.flexButton]} onPress={save}><Text style={styles.primaryButtonText}>Salvar</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function ListEditorScreen({ navigate, listId }) {
  const { contacts, lists, dispatch } = useAppData();
  const existing = lists.find((list) => list.id === listId);
  const [name, setName] = useState(existing?.name || '');
  const [description, setDescription] = useState(existing?.description || '');
  const [contactIds, setContactIds] = useState(existing?.contactIds || []);
  const [color, setColor] = useState(existing?.color || palette[1]);
  const [search, setSearch] = useState('');
  const visible = contacts.filter((contact) => `${contact.name} ${contact.phone}`.toLowerCase().includes(search.toLowerCase()));

  function toggle(id) {
    setContactIds((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  }

  function save() {
    if (!name.trim()) return Alert.alert('Nome obrigatório', 'Informe um nome para a lista.');
    if (!contactIds.length) return Alert.alert('Sem contatos', 'Selecione pelo menos um contato.');
    dispatch({ type: 'saveList', payload: { ...existing, name, description, contactIds, color } });
    navigate('broadcasts');
  }

  function remove() {
    Alert.alert('Excluir lista', 'Deseja excluir esta lista de transmissão?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => { dispatch({ type: 'deleteList', payload: existing.id }); navigate('broadcasts'); } },
    ]);
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <BackHeader title={existing ? 'Editar lista' : 'Nova lista'} subtitle={`${contactIds.length} destinatários selecionados`} onBack={() => navigate('broadcasts')} />
      <ScrollView contentContainerStyle={styles.scrollBody} keyboardShouldPersistTaps="handled">
        <Text style={styles.fieldLabel}>NOME DA LISTA</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Ex.: Clientes VIP" placeholderTextColor={colors.muted} />
        <Text style={[styles.fieldLabel, { marginTop: 18 }]}>DESCRIÇÃO</Text>
        <TextInput style={styles.input} value={description} onChangeText={setDescription} placeholder="Opcional" placeholderTextColor={colors.muted} />
        <Text style={[styles.fieldLabel, { marginTop: 18 }]}>COR</Text>
        <View style={styles.pillRow}>
          {palette.map((entry) => (
            <TouchableOpacity key={entry} onPress={() => setColor(entry)} style={[styles.checkbox, { backgroundColor: entry, borderColor: color === entry ? colors.text : entry }]}>
              {color === entry && <Text style={styles.checkboxTick}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
        <Text style={[styles.fieldLabel, { marginTop: 22 }]}>CONTATOS</Text>
        <SearchBox value={search} onChangeText={setSearch} placeholder="Buscar contato" />
        <View style={styles.recipientList}>
          {visible.map((contact) => (
            <ContactRow key={contact.id} contact={contact} selected={contactIds.includes(contact.id)} onPress={() => toggle(contact.id)} />
          ))}
          {!visible.length && <EmptyState text="Nenhum contato para selecionar." />}
        </View>
        <View style={styles.formActions}>
          {existing && <TouchableOpacity style={[styles.dangerButton, styles.flexButton]} onPress={remove}><Text style={styles.dangerButtonText}>Excluir</Text></TouchableOpacity>}
          <TouchableOpacity style={[styles.primaryButton, styles.flexButton]} onPress={save}><Text style={styles.primaryButtonText}>Salvar lista</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function ComposerScreen({ navigate, listId, contactId }) {
  const { contacts, lists, dispatch } = useAppData();
  const [message, setMessage] = useState('');
  const [listIds, setListIds] = useState(listId ? [listId] : []);
  const [contactIds, setContactIds] = useState(contactId ? [contactId] : []);
  const selectedRecipients = unique([
    ...lists.filter((list) => listIds.includes(list.id)).flatMap((list) => list.contactIds),
    ...contactIds,
  ]);
  const canSend = selectedRecipients.length > 0 && message.trim().length > 0;

  function toggleList(id) {
    setListIds((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  }

  function toggleContact(id) {
    setContactIds((current) => current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]);
  }

  function send() {
    if (!selectedRecipients.length) return Alert.alert('Escolha os destinatários', 'Selecione pelo menos uma lista ou contato.');
    if (!message.trim()) return Alert.alert('Mensagem vazia', 'Escreva uma mensagem antes de enviar.');
    Alert.alert('Confirmar transmissão', `Enviar esta mensagem para ${selectedRecipients.length} destinatário(s) únicos?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Enviar',
        onPress: () => {
          dispatch({ type: 'sendBroadcast', payload: { text: message.trim(), listIds, contactIds } });
          Alert.alert('Mensagem enviada', 'A transmissão foi registrada nas conversas individuais.');
          setMessage('');
          navigate('broadcasts');
        },
      },
    ]);
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <BackHeader title="Nova transmissão" subtitle={`${selectedRecipients.length} destinatários únicos`} onBack={() => navigate('broadcasts')} action={<TouchableOpacity disabled={!canSend} style={[styles.primaryButton, !canSend && styles.disabledButton]} onPress={send}><Text style={styles.primaryButtonText}>Enviar</Text></TouchableOpacity>} />
      <ScrollView contentContainerStyle={styles.scrollBody} keyboardShouldPersistTaps="handled">
        <Text style={styles.fieldLabel}>LISTAS</Text>
        <View style={styles.recipientList}>
          {lists.map((list) => (
            <TouchableOpacity key={list.id} style={[styles.recipientRow, listIds.includes(list.id) && styles.recipientRowSelected]} onPress={() => toggleList(list.id)}>
              <Avatar initials={getInitials(list.name)} color={list.color} size={42} />
              <View style={styles.recipientCopy}>
                <Text style={styles.recipientName}>{list.name}</Text>
                <Text style={styles.detailSubtitle}>{list.contactIds.length} contatos</Text>
              </View>
              <Checkbox selected={listIds.includes(list.id)} />
            </TouchableOpacity>
          ))}
          {!lists.length && <EmptyState text="Crie uma lista antes de selecionar por lista." />}
        </View>
        <Text style={[styles.fieldLabel, { marginTop: 24 }]}>CONTATOS AVULSOS</Text>
        <View style={styles.recipientList}>
          {contacts.map((contact) => (
            <ContactRow key={contact.id} contact={contact} selected={contactIds.includes(contact.id)} onPress={() => toggleContact(contact.id)} />
          ))}
          {!contacts.length && <EmptyState text="Nenhum contato cadastrado." />}
        </View>
        <Text style={[styles.fieldLabel, { marginTop: 26 }]}>MENSAGEM</Text>
        <View style={styles.card}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={1000}
            placeholder="Escreva sua mensagem aqui..."
            placeholderTextColor={colors.muted}
            style={[styles.input, styles.textArea, { borderWidth: 0 }]}
            textAlignVertical="top"
          />
          <View style={styles.editorToolbar}>
            <View style={styles.editorActions}>
              <TouchableOpacity onPress={() => Alert.alert('Anexos', 'Funcionalidade não disponível nesta versão.')}><Text style={styles.editorAction}>+</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => setMessage((value) => `${value} 🙂`)}><Text style={styles.editorAction}>☺</Text></TouchableOpacity>
            </View>
            <Text style={styles.charCount}>{message.length}/1000</Text>
          </View>
        </View>
        <View style={styles.sendSummary}>
          <Text style={styles.sendSummaryIcon}>i</Text>
          <Text style={styles.sendSummaryText}>Contatos duplicados são removidos. Cada pessoa recebe a mensagem em uma conversa individual.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function BroadcastDetailScreen({ navigate, transmissionId, listId }) {
  const { contacts, lists, transmissions } = useAppData();
  const list = lists.find((entry) => entry.id === listId);
  const transmission = transmissions.find((entry) => entry.id === transmissionId) || transmissions.find((entry) => entry.listIds.includes(listId));
  if (!list && !transmission) return <MissingScreen navigate={navigate} />;
  const stats = countTransmission(transmission);
  const recipients = (transmission?.recipientIds || list?.contactIds || []).map((id) => contacts.find((contact) => contact.id === id)).filter(Boolean);

  return (
    <View style={styles.screen}>
      <BackHeader
        title={list?.name || 'Transmissão'}
        subtitle={`${recipients.length} destinatários`}
        onBack={() => navigate('broadcasts')}
        action={<IconButton onPress={() => navigate('listEditor', { listId: list?.id })}>✎</IconButton>}
      />
      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        <View style={styles.detailHero}>
          <View style={[styles.detailHeroIcon, { backgroundColor: list?.color || colors.primary }]}>
            <Text style={styles.detailHeroMark}>◁</Text>
          </View>
          <Text style={styles.detailHeroTitle}>{list?.name || 'Envio broadcast'}</Text>
          <Text style={styles.detailHeroText}>{list?.description || 'Histórico de envio local'}</Text>
        </View>
        {transmission ? (
          <>
            <Text style={styles.dateDivider}>{formatDateTime(transmission.createdAt)}</Text>
            <View style={[styles.messageBubble, styles.sentBubble]}>
              <Text style={[styles.messageText, styles.sentText]}>{transmission.text}</Text>
              <View style={styles.messageMetaRow}>
                <Text style={styles.messageTime}>{formatTime(transmission.createdAt)}</Text>
                <Text style={styles.messageCheck}>✓✓</Text>
              </View>
            </View>
            <View style={styles.statsCard}>
              <Text style={styles.statsTitle}>Desempenho do envio</Text>
              <View style={styles.statsRow}>
                <View style={styles.statItem}><Text style={styles.statValue}>{stats.delivered}</Text><Text style={styles.statLabel}>Entregues</Text></View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}><Text style={styles.statValue}>{stats.opened}</Text><Text style={styles.statLabel}>Abertas</Text></View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}><Text style={[styles.statValue, { color: colors.accent }]}>{stats.openRate}%</Text><Text style={styles.statLabel}>Taxa</Text></View>
              </View>
            </View>
            <Text style={[styles.sectionTitle, { marginTop: 20, marginBottom: 8 }]}>Destinatários</Text>
            <View style={styles.card}>
              {recipients.map((contact) => {
                const status = transmission.statuses[contact.id];
                return (
                  <View key={contact.id} style={styles.statusLine}>
                    <View>
                      <Text style={styles.statusText}>{contact.name}</Text>
                      <Text style={styles.statusMeta}>{contact.phone}</Text>
                    </View>
                    <Text style={styles.statusMeta}>{status?.opened ? 'Aberta' : status?.delivered ? 'Entregue' : 'Pendente'}</Text>
                  </View>
                );
              })}
            </View>
          </>
        ) : (
          <EmptyState text="Esta lista ainda não possui transmissões. Toque em enviar para registrar a primeira." />
        )}
      </ScrollView>
      <View style={styles.composerBar}>
        <TouchableOpacity style={styles.attachButton} onPress={() => Alert.alert('Anexos', 'Funcionalidade não disponível nesta versão.')}><Text style={styles.attachText}>+</Text></TouchableOpacity>
        <TouchableOpacity style={styles.fakeInput} onPress={() => navigate('composer', { listId: list?.id })}><Text style={styles.fakeInputText}>Escreva uma transmissão...</Text></TouchableOpacity>
        <TouchableOpacity style={styles.sendRound} onPress={() => navigate('composer', { listId: list?.id })}><Text style={styles.sendRoundText}>➤</Text></TouchableOpacity>
      </View>
    </View>
  );
}

export function ChatScreen({ navigate, contactId }) {
  const { contacts, conversations, dispatch } = useAppData();
  const contact = contacts.find((entry) => entry.id === contactId);
  const conversation = conversations.find((entry) => entry.contactId === contactId);
  const [message, setMessage] = useState('');
  if (!contact) return <MissingScreen navigate={navigate} title="Contato não encontrado" />;

  function send() {
    if (!message.trim()) return Alert.alert('Mensagem vazia', 'Escreva uma mensagem antes de enviar.');
    dispatch({ type: 'sendIndividual', payload: { contactId, text: message.trim() } });
    setMessage('');
  }

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <BackHeader
        title={contact.name}
        subtitle={contact.phone}
        onBack={() => navigate('inbox')}
        action={<IconButton onPress={() => navigate('contactForm', { contactId })}>✎</IconButton>}
      />
      <FlatList
        data={conversation?.messages || []}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.scrollBody}
        renderItem={({ item }) => {
          const sent = item.direction === 'sent';
          return (
            <View style={[styles.messageBubble, sent ? styles.sentBubble : styles.receivedBubble]}>
              <Text style={[styles.messageText, sent ? styles.sentText : styles.receivedText]}>{item.text}</Text>
              <View style={styles.messageMetaRow}>
                {item.broadcastId && <Text style={[styles.messageTime, !sent && styles.receivedTime]}>broadcast</Text>}
                <Text style={[styles.messageTime, !sent && styles.receivedTime]}>{formatTime(item.createdAt)}</Text>
                {sent && <Text style={styles.messageCheck}>✓✓</Text>}
              </View>
            </View>
          );
        }}
        ListEmptyComponent={<EmptyState text="Nenhuma mensagem nesta conversa." />}
      />
      <View style={styles.composerBar}>
        <TouchableOpacity style={styles.attachButton} onPress={() => Alert.alert('Anexos', 'Funcionalidade não disponível nesta versão.')}><Text style={styles.attachText}>+</Text></TouchableOpacity>
        <TextInput style={styles.fakeInput} value={message} onChangeText={setMessage} placeholder="Escreva uma mensagem..." placeholderTextColor={colors.muted} />
        <TouchableOpacity style={[styles.sendRound, !message.trim() && styles.disabledButton]} onPress={send} disabled={!message.trim()}><Text style={styles.sendRoundText}>➤</Text></TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export function SettingsScreen({ navigate }) {
  const { contacts, lists, conversations, transmissions, settings, dispatch, resetDemoData } = useAppData();

  function reset() {
    Alert.alert('Restaurar demonstração', 'Isso apaga os dados locais atuais e recria os dados iniciais. Deseja continuar?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Restaurar', style: 'destructive', onPress: resetDemoData },
    ]);
  }

  return (
    <View style={styles.screen}>
      <BrandHeader title="Ajustes" showSearch={false} />
      <View style={styles.pageTitleRow}>
        <View>
          <Text style={styles.eyebrow}>PROTOCOLO LOCAL</Text>
          <Text style={styles.pageTitle}>Ajustes</Text>
        </View>
      </View>
      <ScrollView contentContainerStyle={styles.listContent}>
        <View style={styles.card}>
          <Text style={styles.statsTitle}>Vox Broadcast</Text>
          <Text style={styles.chatMessage}>Versão do protótipo: {appInfo.version}</Text>
          <Text style={styles.chatMessage}>Envios, entregas e aberturas são simulações locais para demonstração acadêmica.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.statsTitle}>Dados locais</Text>
          <Text style={styles.chatMessage}>{contacts.length} contatos, {lists.length} listas, {conversations.length} conversas e {transmissions.length} transmissões.</Text>
        </View>
        <TouchableOpacity style={styles.statusLine} onPress={() => dispatch({ type: 'toggleCompactMode' })}>
          <View>
            <Text style={styles.statusText}>Modo compacto</Text>
            <Text style={styles.statusMeta}>Preferência local demonstrativa</Text>
          </View>
          <View style={[styles.switchTrack, settings.compactMode ? styles.switchTrackOn : styles.switchTrackOff]}>
            <View style={[styles.switchKnob, settings.compactMode ? styles.switchKnobOn : styles.switchKnobOff]} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.dangerButton, { marginTop: 22 }]} onPress={reset}>
          <Text style={styles.dangerButtonText}>Restaurar dados de demonstração</Text>
        </TouchableOpacity>
      </ScrollView>
      <BottomNav active="settings" onChange={navigate} />
    </View>
  );
}
