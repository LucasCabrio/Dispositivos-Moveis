import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { colors } from '../theme';
import { styles } from '../theme/styles';

export function IconButton({ children, onPress, light = false, disabled = false }) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={[styles.iconButton, light && styles.iconButtonLight, disabled && styles.disabledButton]}
    >
      <Text style={[styles.iconButtonText, light && styles.iconButtonTextLight]}>{children}</Text>
    </TouchableOpacity>
  );
}

export function Avatar({ initials, color, size = 54, online = false }) {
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

export function BrandHeader({ title = 'Vox', onSearch, showSearch = true }) {
  return (
    <View style={styles.header}>
      <View style={styles.brandRow}>
        <View style={styles.logo}>
          <Text style={styles.logoMark}>V</Text>
        </View>
        <Text style={styles.brand}>vox</Text>
      </View>
      <View style={styles.headerActions}>
        {showSearch && <IconButton onPress={onSearch}>⌕</IconButton>}
        <IconButton onPress={() => Alert.alert(title, 'Funcionalidade nao disponivel nesta versao.')}>•••</IconButton>
      </View>
    </View>
  );
}

export function BottomNav({ active, onChange }) {
  const items = [
    { id: 'inbox', icon: '◎', label: 'Conversas' },
    { id: 'broadcasts', icon: '◁', label: 'Transmissoes' },
    { id: 'contacts', icon: '♙', label: 'Contatos' },
    { id: 'settings', icon: '⚙', label: 'Ajustes' },
  ];

  return (
    <View style={styles.bottomNav}>
      {items.map((item) => {
        const selected = active === item.id;
        return (
          <TouchableOpacity key={item.id} style={styles.navItem} onPress={() => onChange(item.id)}>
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

export function SearchBox({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.searchBox}>
      <Text style={styles.searchIcon}>⌕</Text>
      <TextInput
        autoFocus
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={styles.searchInput}
      />
      {!!value && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <Text style={styles.clearSearch}>×</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

export function Checkbox({ selected }) {
  return (
    <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
      {selected && <Text style={styles.checkboxTick}>✓</Text>}
    </View>
  );
}

export function EmptyState({ text }) {
  return <Text style={styles.emptyText}>{text}</Text>;
}
