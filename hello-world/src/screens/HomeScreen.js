import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import EraCard from '../components/EraCard';
import { ERAS } from '../data/eras';
import { colors } from '../theme/colors';

export default function HomeScreen({ onStartQuiz }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
      <View style={styles.hero}>
        <View style={styles.heroGlow1} />
        <View style={styles.heroGlow2} />
        <View style={styles.heroGlow3} />
        <Text style={styles.heroStars}>✦ ✧ ✦</Text>
        <Text style={styles.heroSmall}>WELCOME TO</Text>
        <Text style={styles.heroTitle}>THE ERAS</Text>
        <Text style={styles.heroSubtitle}>
          Do country ao glitter, da floresta aos poemas: explore uma jornada por todas as eras.
        </Text>
        <TouchableOpacity style={styles.heroButton} activeOpacity={0.85} onPress={onStartQuiz}>
          <Text style={styles.heroButtonText}>✨ Descobrir minha era</Text>
        </TouchableOpacity>
        <Text style={styles.heroDecoration}>♡　✦　☽　✧　☆</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionEyebrow}>✦ THE COLLECTION</Text>
        <Text style={styles.sectionTitle}>Escolha uma era</Text>
        <Text style={styles.sectionDescription}>Do primeiro álbum ao espetáculo mais recente.</Text>
      </View>

      <View style={styles.grid}>
        {ERAS.map((era, index) => (
          <EraCard key={era.id} era={era} isOffset={index % 2 === 1} />
        ))}
      </View>

      <View style={styles.quizBanner}>
        <Text style={styles.quizBannerEmoji}>🔮</Text>
        <Text style={styles.quizEyebrow}>THE ULTIMATE QUESTION</Text>
        <Text style={styles.quizTitle}>Qual é a sua era?</Text>
        <Text style={styles.quizDescription}>
          Oito perguntas extremamente científicas, absolutamente dramáticas e provavelmente capazes de revelar sua verdadeira era.
        </Text>
        <TouchableOpacity style={styles.quizButton} onPress={onStartQuiz} activeOpacity={0.85}>
          <Text style={styles.quizButtonText}>COMEÇAR O QUIZ</Text>
          <Text style={styles.quizButtonArrow}>→</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerStars}>✦ ✧ ✦</Text>
        <Text style={styles.footerTitle}>LONG LIVE ALL THE MAGIC</Text>
        <Text style={styles.footerText}>Fan app experimental criado com React Native + Expo</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingBottom: 50, backgroundColor: colors.background },
  hero: {
    minHeight: 570,
    paddingHorizontal: 26,
    paddingTop: 80,
    paddingBottom: 45,
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  heroGlow1: {
    position: 'absolute', width: 340, height: 340, borderRadius: 170,
    backgroundColor: '#9E55D1', opacity: 0.24, top: -130, right: -120,
  },
  heroGlow2: {
    position: 'absolute', width: 320, height: 320, borderRadius: 160,
    backgroundColor: '#E98DBB', opacity: 0.16, bottom: -80, left: -120,
  },
  heroGlow3: {
    position: 'absolute', width: 180, height: 180, borderRadius: 90,
    backgroundColor: '#DB9F4A', opacity: 0.1, top: 180, right: -70,
  },
  heroStars: { color: '#E7C7F7', fontSize: 24, letterSpacing: 11, marginBottom: 28 },
  heroSmall: { color: '#C69CDC', fontSize: 12, fontWeight: '900', letterSpacing: 5 },
  heroTitle: { color: colors.white, fontSize: 58, fontWeight: '900', letterSpacing: 4, lineHeight: 67, marginTop: 6 },
  heroSubtitle: { color: '#CFC2D6', fontSize: 17, lineHeight: 27, maxWidth: 350, marginTop: 18 },
  heroButton: {
    marginTop: 35, backgroundColor: colors.white, borderRadius: 40,
    paddingHorizontal: 24, paddingVertical: 17, alignSelf: 'flex-start',
    shadowColor: colors.white, shadowOpacity: 0.18, shadowRadius: 15, elevation: 8,
  },
  heroButtonText: { color: '#25132F', fontSize: 15, fontWeight: '900' },
  heroDecoration: { marginTop: 45, color: '#8B7895', fontSize: 18, letterSpacing: 7 },
  section: { paddingHorizontal: 20, paddingTop: 40, paddingBottom: 22 },
  sectionEyebrow: { color: colors.purple, fontSize: 11, fontWeight: '900', letterSpacing: 3 },
  sectionTitle: { color: colors.white, fontSize: 31, fontWeight: '900', marginTop: 7 },
  sectionDescription: { color: colors.muted, fontSize: 14, marginTop: 7 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12 },
  quizBanner: { marginHorizontal: 20, marginTop: 45, padding: 30, borderRadius: 35, backgroundColor: '#E9D3EF' },
  quizBannerEmoji: { fontSize: 45, marginBottom: 18 },
  quizEyebrow: { color: '#764F81', fontSize: 10, fontWeight: '900', letterSpacing: 3 },
  quizTitle: { color: '#2B1833', fontSize: 34, fontWeight: '900', marginTop: 7 },
  quizDescription: { color: '#66506D', fontSize: 15, lineHeight: 23, marginTop: 12 },
  quizButton: {
    marginTop: 27, backgroundColor: '#2A1732', paddingHorizontal: 20,
    paddingVertical: 17, borderRadius: 30, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center',
  },
  quizButtonText: { color: colors.white, fontWeight: '900', fontSize: 13, letterSpacing: 1.5 },
  quizButtonArrow: { color: colors.white, fontSize: 22 },
  footer: { alignItems: 'center', paddingTop: 60, paddingBottom: 25, paddingHorizontal: 20 },
  footerStars: { color: '#9C73AC', letterSpacing: 8, fontSize: 16 },
  footerTitle: { color: '#E5D9E9', fontSize: 11, fontWeight: '900', letterSpacing: 2, marginTop: 15 },
  footerText: { color: '#655B6A', fontSize: 10, textAlign: 'center', marginTop: 7 },
});
