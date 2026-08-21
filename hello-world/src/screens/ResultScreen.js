import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { colors } from '../theme/colors';

export default function ResultScreen({ era, onRestart, onGoHome }) {
  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: era.dark }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.glow, { backgroundColor: era.color }]} />
      <Text style={styles.stars}>✦ ✧ ✦</Text>
      <Text style={styles.small}>AND THE RESULTS ARE IN...</Text>
      <Text style={styles.intro}>Você é</Text>

      <View style={styles.imageFrame}>
        <Image source={{ uri: era.image }} style={styles.image} resizeMode="cover" />
        <View style={styles.imageBorder} />
      </View>

      <Text style={styles.emoji}>{era.emoji}</Text>
      <Text style={styles.eraName}>{era.name}</Text>
      <Text style={styles.year}>THE {era.year} ERA</Text>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerStar}>✦</Text>
        <View style={styles.dividerLine} />
      </View>

      <Text style={styles.vibe}>{era.vibe}</Text>
      <Text style={styles.description}>{era.description}</Text>

      <View style={styles.quoteBox}>
        <Text style={styles.quoteMark}>“</Text>
        <Text style={styles.quote}>
          Esta é a fase em que você entra no ambiente e a trilha sonora começa automaticamente.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.restartButton, { backgroundColor: era.color }]}
        onPress={onRestart}
        accessibilityRole="button"
      >
        <Text style={styles.restartButtonText}>↻ FAZER NOVAMENTE</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.homeButton} onPress={onGoHome} accessibilityRole="button">
        <Text style={styles.homeButtonText}>← Voltar para todas as eras</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    minHeight: '100%', alignItems: 'center', paddingHorizontal: 25,
    paddingTop: 60, paddingBottom: 60, overflow: 'hidden',
  },
  glow: {
    position: 'absolute', width: 470, height: 470, borderRadius: 235,
    opacity: 0.15, top: -210, right: -180,
  },
  stars: { color: colors.white, opacity: 0.8, letterSpacing: 9, fontSize: 18 },
  small: { color: colors.white, opacity: 0.65, fontSize: 10, fontWeight: '900', letterSpacing: 3, marginTop: 30 },
  intro: { color: colors.white, fontSize: 22, marginTop: 8, marginBottom: 25 },
  imageFrame: {
    width: 230, height: 290, borderRadius: 26, overflow: 'hidden',
    transform: [{ rotate: '-2deg' }], shadowColor: '#000000',
    shadowOpacity: 0.6, shadowRadius: 25, elevation: 15,
  },
  image: { width: '100%', height: '100%' },
  imageBorder: { ...StyleSheet.absoluteFillObject, borderWidth: 6, borderColor: colors.white, borderRadius: 26 },
  emoji: { fontSize: 38, marginTop: 28 },
  eraName: { color: colors.white, fontSize: 37, lineHeight: 44, fontWeight: '900', textAlign: 'center', marginTop: 7 },
  year: { color: colors.white, opacity: 0.65, fontSize: 10, fontWeight: '900', letterSpacing: 3, marginTop: 9 },
  divider: { flexDirection: 'row', alignItems: 'center', width: '75%', marginVertical: 28 },
  dividerLine: { flex: 1, height: 1, backgroundColor: 'rgba(255,255,255,0.25)' },
  dividerStar: { color: colors.white, marginHorizontal: 14 },
  vibe: { color: colors.white, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  description: { color: colors.white, opacity: 0.78, textAlign: 'center', fontSize: 15, lineHeight: 24, maxWidth: 350, marginTop: 12 },
  quoteBox: {
    marginTop: 30, width: '100%', backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.13)', borderRadius: 25, padding: 22,
  },
  quoteMark: { color: colors.white, opacity: 0.4, fontSize: 40, lineHeight: 30 },
  quote: { color: colors.white, opacity: 0.9, fontSize: 15, fontStyle: 'italic', lineHeight: 23, marginTop: 4 },
  restartButton: { marginTop: 30, width: '100%', paddingVertical: 17, alignItems: 'center', borderRadius: 28 },
  restartButtonText: { color: colors.white, fontSize: 13, fontWeight: '900', letterSpacing: 1.3 },
  homeButton: { padding: 18, marginTop: 8 },
  homeButtonText: { color: colors.white, opacity: 0.7, fontWeight: '700' },
});
