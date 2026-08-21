import { Image, StyleSheet, Text, View } from 'react-native';

export default function EraCard({ era, isOffset }) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: era.dark },
        isOffset && styles.offset,
      ]}
    >
      <Image source={{ uri: era.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.overlay} />

      <View style={styles.top}>
        <Text style={styles.emoji}>{era.emoji}</Text>
        <View style={styles.yearBadge}>
          <Text style={styles.year}>{era.year}</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.name} numberOfLines={2}>{era.name}</Text>
        <Text style={styles.vibe} numberOfLines={2}>{era.vibe}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '46%',
    height: 265,
    marginHorizontal: '2%',
    marginBottom: 18,
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  offset: { marginTop: 24 },
  image: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.32)' },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 14,
  },
  emoji: { fontSize: 25 },
  yearBadge: {
    backgroundColor: 'rgba(0,0,0,0.43)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  year: { color: '#FFFFFF', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  bottom: { position: 'absolute', bottom: 15, left: 15, right: 12 },
  name: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowRadius: 5,
  },
  vibe: { color: '#ECE7EE', fontSize: 11, lineHeight: 15, marginTop: 4 },
});
