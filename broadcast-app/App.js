import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { broadcasts, chats } from './src/data';
import { colors } from './src/theme';

function IconButton({ children, onPress, light = false }) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.iconButton, light && styles.iconButtonLight]}
    >
      <Text style={[styles.iconButtonText, light && styles.iconButtonTextLight]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

function Avatar({ initials, color, size = 54, online = false }) {
  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[
          styles.avatar,
          { width: size, height: size, borderRadius: size / 2, backgroundColor: color },
        ]}
      >
        <Text style={[styles.avatarText, { fontSize: size * 0.32 }]}>{initials}</Text>
      </View>
      {online && <View style={styles.onlineDot} />}
    </View>
  );
}

function BrandHeader({ title = 'Mensagens', onSearch }) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <View style={styles.logo}>
          <Text style={styles.logoMark}>V</Text>
        </View>
        <Text style={styles.brand}>vox</Text>
      </View>
      <View style={styles.headerActions}>
        <IconButton onPress={onSearch}>⌕</IconButton>
        <IconButton onPress={() => Alert.alert(title, 'Mais opções em breve.')}>•••</IconButton>
      </View>
    </View>
  );
}

function BottomNav({ active, onChange }) {
  const items = [
    { id: 'inbox', icon: '◉', label: 'Conversas' },
    { id: 'broadcasts', icon: '◁', label: 'Transmissões' },
    { id: 'contacts', icon: '♙', label: 'Contatos' },
    { id: 'settings', icon: '⚙', label: 'Ajustes' },
  ];

  return (
    <View style={styles.bottomNav}>
      {items.map((item) => {
        const selected = active === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={styles.navItem}
            onPress={() => onChange(item.id)}
          >
            <View style={[styles.navIconWrap, selected && styles.navIconWrapActive]}>
              <Text style={[styles.navIcon, selected && styles.navTextActive]}>{item.icon}</Text>
            </View>
            <Text style={[styles.navLabel, selected && styles.navTextActive]}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function InboxScreen({ onNavigate, onCompose }) {
  const [search, setSearch] = useState('');
  const [searching, setSearching] = useState(false);
  const visibleChats = chats.filter((chat) =>
    `${chat.name} ${chat.message}`.toLowerCase().includes(search.toLowerCase())
  );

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

      {searching && (
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            autoFocus
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar conversa"
            placeholderTextColor={colors.muted}
            style={styles.searchInput}
          />
          {!!search && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearSearch}>×</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <View style={styles.broadcastBanner}>
        <View style={styles.bannerIcon}>
          <Text style={styles.bannerIconText}>◁</Text>
        </View>
        <TouchableOpacity style={styles.bannerCopy} onPress={() => onNavigate('broadcasts')}>
          <Text style={styles.bannerTitle}>Transmissões</Text>
          <Text style={styles.bannerSubtitle}>Envie uma mensagem para vários contatos</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onNavigate('broadcasts')}>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recentes</Text>
        <Text style={styles.sectionMeta}>{visibleChats.length} conversas</Text>
      </View>

      <FlatList
        data={visibleChats}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatRow}
            onPress={() => Alert.alert(item.name, item.message)}
          >
            <Avatar {...item} />
            <View style={styles.chatCopy}>
              <View style={styles.chatTopline}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={[styles.chatTime, item.unread && styles.chatTimeUnread]}>
                  {item.time}
                </Text>
              </View>
              <View style={styles.chatTopline}>
                <Text style={styles.chatMessage} numberOfLines={1}>{item.message}</Text>
                {!!item.unread && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{item.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhuma conversa encontrada.</Text>}
      />

      <TouchableOpacity style={styles.fab} onPress={onCompose}>
        <Text style={styles.fabText}>＋</Text>
      </TouchableOpacity>
      <BottomNav active="inbox" onChange={onNavigate} />
    </View>
  );
}

function BroadcastsScreen({ onNavigate, onOpen, onCompose }) {
  return (
    <View style={styles.screen}>
      <BrandHeader title="Transmissões" />
      <View style={styles.pageTitleRow}>
        <View>
          <Text style={styles.eyebrow}>ALCANCE MAIS PESSOAS</Text>
          <Text style={styles.pageTitle}>Transmissões</Text>
        </View>
        <TouchableOpacity style={styles.newSmallButton} onPress={() => onCompose(null)}>
          <Text style={styles.newSmallButtonText}>＋ Nova</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.insightCard}>
        <View style={styles.insightTopline}>
          <View>
            <Text style={styles.insightLabel}>ALCANCE TOTAL</Text>
            <Text style={styles.insightValue}>1.470</Text>
          </View>
          <View style={styles.trendPill}>
            <Text style={styles.trendText}>↗ 12%</Text>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <View style={styles.progressValue} />
        </View>
        <Text style={styles.insightFooter}>1.118 mensagens abertas nos últimos 30 dias</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Suas listas</Text>
        <Text style={styles.sectionMeta}>{broadcasts.length} ativas</Text>
      </View>

      <ScrollView contentContainerStyle={styles.broadcastList} showsVerticalScrollIndicator={false}>
        {broadcasts.map((item) => (
          <TouchableOpacity key={item.id} style={styles.broadcastCard} onPress={() => onOpen(item)}>
            <Avatar {...item} size={52} />
            <View style={styles.broadcastCardCopy}>
              <View style={styles.chatTopline}>
                <Text style={styles.chatName}>{item.name}</Text>
                <Text style={styles.chatTime}>{item.time}</Text>
              </View>
              <Text style={styles.broadcastMembers}>{item.members.toLocaleString('pt-BR')} destinatários</Text>
              <Text style={styles.chatMessage} numberOfLines={1}>{item.lastMessage}</Text>
            </View>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.createListCard} onPress={() => onCompose(null)}>
          <View style={styles.createListIcon}><Text style={styles.createListPlus}>＋</Text></View>
          <View>
            <Text style={styles.createListTitle}>Criar nova transmissão</Text>
            <Text style={styles.createListSubtitle}>Escolha os contatos e comece a enviar</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
      <BottomNav active="broadcasts" onChange={onNavigate} />
    </View>
  );
}

function DetailScreen({ item, sentMessage, onBack, onCompose }) {
  const openRate = Math.round((item.opened / item.delivered) * 100);
  return (
    <View style={styles.screen}>
      <View style={styles.detailHeader}>
        <IconButton onPress={onBack}>‹</IconButton>
        <View style={styles.detailIdentity}>
          <Avatar {...item} size={42} />
          <View>
            <Text style={styles.detailTitle}>{item.name}</Text>
            <Text style={styles.detailSubtitle}>{item.members.toLocaleString('pt-BR')} destinatários</Text>
          </View>
        </View>
        <IconButton onPress={() => Alert.alert('Detalhes', item.subtitle)}>•••</IconButton>
      </View>

      <ScrollView contentContainerStyle={styles.detailBody} showsVerticalScrollIndicator={false}>
        <View style={styles.detailHero}>
          <View style={[styles.detailHeroIcon, { backgroundColor: item.color }]}>
            <Text style={styles.detailHeroMark}>◁</Text>
          </View>
          <Text style={styles.detailHeroTitle}>{item.name}</Text>
          <Text style={styles.detailHeroText}>{item.subtitle}</Text>
        </View>

        <Text style={styles.dateDivider}>HOJE</Text>
        <View style={styles.messageBubble}>
          <Text style={styles.messageText}>{item.lastMessage}</Text>
          <View style={styles.messageMetaRow}>
            <Text style={styles.messageTime}>{item.time}</Text>
            <Text style={styles.messageCheck}>✓✓</Text>
          </View>
        </View>

        {sentMessage?.broadcastId === item.id && (
          <View style={styles.messageBubble}>
            <Text style={styles.messageText}>{sentMessage.text}</Text>
            <View style={styles.messageMetaRow}>
              <Text style={styles.messageTime}>{sentMessage.time}</Text>
              <Text style={styles.messageCheck}>✓✓</Text>
            </View>
          </View>
        )}

        <View style={styles.statsCard}>
          <Text style={styles.statsTitle}>Desempenho do último envio</Text>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{item.delivered}</Text>
              <Text style={styles.statLabel}>Entregues</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{item.opened}</Text>
              <Text style={styles.statLabel}>Abertas</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.accent }]}>{openRate}%</Text>
              <Text style={styles.statLabel}>Taxa de abertura</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.detailComposer}>
        <TouchableOpacity style={styles.attachButton}><Text style={styles.attachText}>＋</Text></TouchableOpacity>
        <TouchableOpacity style={styles.fakeInput} onPress={onCompose}>
          <Text style={styles.fakeInputText}>Escreva uma mensagem...</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.sendRound} onPress={onCompose}><Text style={styles.sendRoundText}>➤</Text></TouchableOpacity>
      </View>
    </View>
  );
}

function ComposerScreen({ item, onBack, onSend }) {
  const [message, setMessage] = useState('');
  const [selectedIds, setSelectedIds] = useState(item ? [item.id] : []);
  const selectedCount = useMemo(
    () => broadcasts.filter((entry) => selectedIds.includes(entry.id)).reduce((sum, entry) => sum + entry.members, 0),
    [selectedIds]
  );

  function toggleList(id) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]
    );
  }

  function handleSend() {
    if (!selectedIds.length) {
      Alert.alert('Escolha os destinatários', 'Selecione pelo menos uma lista de transmissão.');
      return;
    }
    if (!message.trim()) {
      Alert.alert('Mensagem vazia', 'Escreva uma mensagem antes de enviar.');
      return;
    }
    onSend({
      text: message.trim(),
      broadcastId: item?.id,
      lists: selectedIds.length,
      recipients: selectedCount,
    });
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.detailHeader}>
        <IconButton onPress={onBack}>‹</IconButton>
        <View style={styles.composerHeaderCopy}>
          <Text style={styles.detailTitle}>Nova transmissão</Text>
          <Text style={styles.detailSubtitle}>{selectedCount.toLocaleString('pt-BR')} destinatários</Text>
        </View>
        <TouchableOpacity style={styles.sendHeaderButton} onPress={handleSend}>
          <Text style={styles.sendHeaderText}>Enviar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.composerBody} keyboardShouldPersistTaps="handled">
        <Text style={styles.fieldLabel}>ENVIAR PARA</Text>
        <View style={styles.recipientList}>
          {broadcasts.map((entry) => {
            const selected = selectedIds.includes(entry.id);
            return (
              <TouchableOpacity
                key={entry.id}
                style={[styles.recipientRow, selected && styles.recipientRowSelected]}
                onPress={() => toggleList(entry.id)}
              >
                <Avatar {...entry} size={42} />
                <View style={styles.recipientCopy}>
                  <Text style={styles.recipientName}>{entry.name}</Text>
                  <Text style={styles.detailSubtitle}>{entry.members.toLocaleString('pt-BR')} contatos</Text>
                </View>
                <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
                  {selected && <Text style={styles.checkboxTick}>✓</Text>}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={[styles.fieldLabel, { marginTop: 26 }]}>MENSAGEM</Text>
        <View style={styles.messageEditor}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            multiline
            autoFocus={!!item}
            maxLength={1000}
            placeholder="Escreva sua mensagem aqui..."
            placeholderTextColor={colors.muted}
            style={styles.messageInput}
            textAlignVertical="top"
          />
          <View style={styles.editorToolbar}>
            <View style={styles.editorActions}>
              <TouchableOpacity><Text style={styles.editorAction}>＋</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.editorAction}>▧</Text></TouchableOpacity>
              <TouchableOpacity><Text style={styles.editorAction}>☺</Text></TouchableOpacity>
            </View>
            <Text style={styles.charCount}>{message.length}/1000</Text>
          </View>
        </View>

        <View style={styles.sendSummary}>
          <Text style={styles.sendSummaryIcon}>ⓘ</Text>
          <Text style={styles.sendSummaryText}>
            Cada contato receberá a mensagem em uma conversa individual.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default function App() {
  const [screen, setScreen] = useState('inbox');
  const [activeBroadcast, setActiveBroadcast] = useState(null);
  const [lastSent, setLastSent] = useState(null);

  function navigate(destination) {
    if (destination === 'inbox' || destination === 'broadcasts') {
      setScreen(destination);
      return;
    }
    Alert.alert('Vox', 'Esta área faz parte da próxima etapa do protótipo.');
  }

  function openBroadcast(item) {
    setActiveBroadcast(item);
    setScreen('detail');
  }

  function openComposer(item = null) {
    setActiveBroadcast(item);
    setScreen('composer');
  }

  function finishSend(payload) {
    const sent = {
      ...payload,
      time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };
    setLastSent(sent);
    Alert.alert('Mensagem enviada', `Sua transmissão foi enviada para ${payload.recipients.toLocaleString('pt-BR')} destinatários.`);
    setScreen(activeBroadcast ? 'detail' : 'broadcasts');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" backgroundColor={colors.background} />
      <View style={styles.appFrame}>
        {screen === 'inbox' && <InboxScreen onNavigate={navigate} onCompose={() => openComposer()} />}
        {screen === 'broadcasts' && (
          <BroadcastsScreen onNavigate={navigate} onOpen={openBroadcast} onCompose={openComposer} />
        )}
        {screen === 'detail' && activeBroadcast && (
          <DetailScreen
            item={activeBroadcast}
            sentMessage={lastSent}
            onBack={() => setScreen('broadcasts')}
            onCompose={() => openComposer(activeBroadcast)}
          />
        )}
        {screen === 'composer' && (
          <ComposerScreen
            item={activeBroadcast}
            onBack={() => setScreen(activeBroadcast ? 'detail' : 'broadcasts')}
            onSend={finishSend}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  appFrame: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center', backgroundColor: colors.background },
  screen: { flex: 1 },
  header: { height: 66, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 34, height: 34, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-6deg' }] },
  logoMark: { color: '#FFF', fontWeight: '900', fontSize: 18, transform: [{ rotate: '6deg' }] },
  brand: { marginLeft: 9, fontSize: 23, fontWeight: '800', color: colors.text, letterSpacing: -1 },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconButton: { width: 38, height: 38, borderRadius: 13, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.line },
  iconButtonLight: { backgroundColor: 'rgba(255,255,255,.18)', borderColor: 'rgba(255,255,255,.12)' },
  iconButtonText: { color: colors.text, fontSize: 22, fontWeight: '700', lineHeight: 24 },
  iconButtonTextLight: { color: '#FFF' },
  pageTitleRow: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  eyebrow: { color: colors.primary, fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 5 },
  pageTitle: { color: colors.text, fontSize: 30, fontWeight: '800', letterSpacing: -0.8 },
  profileAvatar: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.dark, alignItems: 'center', justifyContent: 'center' },
  profileText: { color: '#FFF', fontWeight: '800' },
  profileStatus: { position: 'absolute', width: 12, height: 12, borderRadius: 6, right: -2, bottom: -2, backgroundColor: colors.accent, borderWidth: 2, borderColor: colors.background },
  searchBox: { marginHorizontal: 20, marginBottom: 15, height: 48, backgroundColor: colors.surface, borderRadius: 16, borderWidth: 1, borderColor: colors.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  searchIcon: { fontSize: 21, color: colors.muted, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 10 },
  clearSearch: { fontSize: 24, color: colors.muted },
  broadcastBanner: { marginHorizontal: 20, marginBottom: 20, borderRadius: 20, backgroundColor: colors.primary, padding: 15, flexDirection: 'row', alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 7 }, shadowOpacity: 0.2, shadowRadius: 14, elevation: 5 },
  bannerIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: 'rgba(255,255,255,.18)', alignItems: 'center', justifyContent: 'center' },
  bannerIconText: { color: '#FFF', fontSize: 25, transform: [{ rotate: '-18deg' }] },
  bannerCopy: { flex: 1, paddingHorizontal: 13 },
  bannerTitle: { color: '#FFF', fontSize: 16, fontWeight: '800', marginBottom: 3 },
  bannerSubtitle: { color: '#DCD9FF', fontSize: 12 },
  chevron: { color: '#FFF', fontSize: 30, fontWeight: '300' },
  sectionHeader: { paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
  sectionTitle: { color: colors.text, fontSize: 17, fontWeight: '800' },
  sectionMeta: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  chatList: { paddingHorizontal: 20, paddingBottom: 112 },
  chatRow: { paddingVertical: 13, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.line },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFF', fontWeight: '800' },
  onlineDot: { position: 'absolute', right: 0, bottom: 1, width: 13, height: 13, borderRadius: 7, backgroundColor: colors.accent, borderWidth: 2, borderColor: colors.background },
  chatCopy: { flex: 1, paddingLeft: 13 },
  chatTopline: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  chatName: { color: colors.text, fontSize: 15, fontWeight: '700', flex: 1 },
  chatTime: { color: colors.muted, fontSize: 11, marginLeft: 8 },
  chatTimeUnread: { color: colors.primary, fontWeight: '800' },
  chatMessage: { color: colors.muted, fontSize: 13, marginTop: 5, flex: 1 },
  unreadBadge: { minWidth: 21, height: 21, paddingHorizontal: 5, borderRadius: 11, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  unreadText: { color: '#FFF', fontSize: 10, fontWeight: '800' },
  emptyText: { color: colors.muted, textAlign: 'center', marginTop: 30 },
  fab: { position: 'absolute', right: 22, bottom: 86, width: 57, height: 57, borderRadius: 19, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', shadowColor: colors.primary, shadowOpacity: 0.35, shadowRadius: 12, shadowOffset: { width: 0, height: 7 }, elevation: 7 },
  fabText: { color: '#FFF', fontSize: 29, fontWeight: '400', marginTop: -2 },
  bottomNav: { height: 72, paddingHorizontal: 10, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.line, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navIconWrap: { minWidth: 36, height: 27, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  navIconWrapActive: { backgroundColor: colors.primarySoft },
  navIcon: { color: colors.muted, fontSize: 17, fontWeight: '700' },
  navLabel: { color: colors.muted, fontSize: 9, fontWeight: '700', marginTop: 3 },
  navTextActive: { color: colors.primary },
  newSmallButton: { backgroundColor: colors.primary, borderRadius: 13, paddingHorizontal: 15, paddingVertical: 10 },
  newSmallButtonText: { color: '#FFF', fontSize: 13, fontWeight: '800' },
  insightCard: { marginHorizontal: 20, marginBottom: 23, borderRadius: 22, padding: 18, backgroundColor: colors.dark },
  insightTopline: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  insightLabel: { color: '#A9ABBA', fontSize: 9, fontWeight: '800', letterSpacing: 1.2 },
  insightValue: { color: '#FFF', fontSize: 28, fontWeight: '800', marginTop: 3 },
  trendPill: { backgroundColor: 'rgba(32,201,151,.16)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 6 },
  trendText: { color: '#5DE0B8', fontSize: 11, fontWeight: '800' },
  progressTrack: { height: 6, backgroundColor: '#3D3F54', borderRadius: 3, marginTop: 14, overflow: 'hidden' },
  progressValue: { width: '76%', height: '100%', borderRadius: 3, backgroundColor: colors.accent },
  insightFooter: { color: '#A9ABBA', fontSize: 11, marginTop: 10 },
  broadcastList: { paddingHorizontal: 20, paddingBottom: 95 },
  broadcastCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: 14, borderRadius: 18, marginBottom: 10, borderWidth: 1, borderColor: colors.line },
  broadcastCardCopy: { flex: 1, paddingLeft: 12 },
  broadcastMembers: { color: colors.primary, fontSize: 11, fontWeight: '700', marginTop: 2 },
  createListCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#C8C5F7', borderRadius: 18, marginTop: 2 },
  createListIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  createListPlus: { color: colors.primary, fontSize: 25 },
  createListTitle: { color: colors.text, fontSize: 14, fontWeight: '800' },
  createListSubtitle: { color: colors.muted, fontSize: 11, marginTop: 3 },
  detailHeader: { minHeight: 68, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.line, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center' },
  detailIdentity: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 10 },
  detailTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  detailSubtitle: { color: colors.muted, fontSize: 11, marginTop: 2 },
  detailBody: { padding: 20, paddingBottom: 105 },
  detailHero: { alignItems: 'center', paddingVertical: 12, marginBottom: 15 },
  detailHeroIcon: { width: 68, height: 68, borderRadius: 23, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  detailHeroMark: { color: '#FFF', fontSize: 32, transform: [{ rotate: '-20deg' }] },
  detailHeroTitle: { color: colors.text, fontSize: 20, fontWeight: '800' },
  detailHeroText: { color: colors.muted, fontSize: 12, marginTop: 5 },
  dateDivider: { alignSelf: 'center', color: colors.muted, backgroundColor: colors.line, borderRadius: 9, paddingHorizontal: 10, paddingVertical: 4, fontSize: 9, fontWeight: '800', marginBottom: 16 },
  messageBubble: { alignSelf: 'flex-end', maxWidth: '84%', backgroundColor: colors.primary, borderRadius: 19, borderBottomRightRadius: 5, paddingHorizontal: 15, paddingTop: 12, paddingBottom: 8, marginBottom: 10 },
  messageText: { color: '#FFF', fontSize: 14, lineHeight: 20 },
  messageMetaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 5 },
  messageTime: { color: '#DAD7FF', fontSize: 9 },
  messageCheck: { color: '#7DE7C7', fontSize: 11, marginLeft: 5, fontWeight: '800' },
  statsCard: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.line, borderRadius: 19, padding: 16, marginTop: 14 },
  statsTitle: { color: colors.text, fontSize: 13, fontWeight: '800', marginBottom: 16 },
  statsRow: { flexDirection: 'row', alignItems: 'center' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { color: colors.text, fontSize: 19, fontWeight: '800' },
  statLabel: { color: colors.muted, fontSize: 9, textAlign: 'center', marginTop: 3 },
  statDivider: { width: 1, height: 35, backgroundColor: colors.line },
  detailComposer: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 76, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.line, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 9 },
  attachButton: { width: 39, height: 39, borderRadius: 13, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
  attachText: { color: colors.primary, fontSize: 23 },
  fakeInput: { flex: 1, height: 43, borderRadius: 15, backgroundColor: colors.background, justifyContent: 'center', paddingHorizontal: 14 },
  fakeInputText: { color: colors.muted, fontSize: 13 },
  sendRound: { width: 43, height: 43, borderRadius: 15, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  sendRoundText: { color: '#FFF', fontSize: 17 },
  composerHeaderCopy: { flex: 1, paddingHorizontal: 12 },
  sendHeaderButton: { backgroundColor: colors.primary, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 12 },
  sendHeaderText: { color: '#FFF', fontSize: 12, fontWeight: '800' },
  composerBody: { padding: 20, paddingBottom: 40 },
  fieldLabel: { color: colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 1.2, marginBottom: 9 },
  recipientList: { backgroundColor: colors.surface, borderRadius: 19, borderWidth: 1, borderColor: colors.line, overflow: 'hidden' },
  recipientRow: { minHeight: 66, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, borderBottomWidth: 1, borderBottomColor: colors.line },
  recipientRowSelected: { backgroundColor: '#FAF9FF' },
  recipientCopy: { flex: 1, paddingLeft: 11 },
  recipientName: { color: colors.text, fontSize: 13, fontWeight: '800' },
  checkbox: { width: 23, height: 23, borderRadius: 8, borderWidth: 1.5, borderColor: '#D5D7E1', alignItems: 'center', justifyContent: 'center' },
  checkboxSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  checkboxTick: { color: '#FFF', fontSize: 13, fontWeight: '900' },
  messageEditor: { minHeight: 180, backgroundColor: colors.surface, borderRadius: 19, borderWidth: 1, borderColor: colors.line, overflow: 'hidden' },
  messageInput: { minHeight: 130, padding: 15, color: colors.text, fontSize: 14, lineHeight: 20 },
  editorToolbar: { minHeight: 48, borderTopWidth: 1, borderTopColor: colors.line, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  editorActions: { flexDirection: 'row', gap: 18 },
  editorAction: { color: colors.primary, fontSize: 19, fontWeight: '700' },
  charCount: { color: colors.muted, fontSize: 10 },
  sendSummary: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 14, backgroundColor: colors.primarySoft, borderRadius: 14, padding: 12 },
  sendSummaryIcon: { color: colors.primary, fontSize: 14, marginRight: 8 },
  sendSummaryText: { flex: 1, color: '#5D59A0', fontSize: 11, lineHeight: 16 },
});
