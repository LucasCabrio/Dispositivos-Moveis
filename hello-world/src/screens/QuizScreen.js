import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { QUIZ } from '../data/quiz';
import { colors } from '../theme/colors';

export default function QuizScreen({ questionIndex, onAnswer, onClose }) {
  const currentQuestion = QUIZ[questionIndex];
  const progress = `${((questionIndex + 1) / QUIZ.length) * 100}%`;

  return (
    <View style={styles.screen}>
      <View style={styles.background1} />
      <View style={styles.background2} />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerSmall}>FIND YOUR ERA</Text>
            <Text style={styles.counter}>{questionIndex + 1} / {QUIZ.length}</Text>
          </View>
          <TouchableOpacity
            accessibilityLabel="Fechar quiz"
            accessibilityRole="button"
            style={styles.closeButton}
            onPress={onClose}
          >
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.progressBackground}>
          <View style={[styles.progressBar, { width: progress }]} />
        </View>

        <Text style={styles.stars}>✦ ✧ ✦</Text>
        <Text style={styles.question}>{currentQuestion.question}</Text>

        <View style={styles.answers}>
          {currentQuestion.answers.map((answer, index) => (
            <TouchableOpacity
              key={answer.text}
              activeOpacity={0.8}
              style={styles.answerButton}
              onPress={() => onAnswer(answer)}
              accessibilityRole="button"
            >
              <View style={styles.answerNumber}>
                <Text style={styles.answerNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.answerText}>{answer.text}</Text>
              <Text style={styles.answerArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.hint}>escolha com o coração ♡</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.quizBackground, overflow: 'hidden' },
  background1: {
    position: 'absolute', width: 360, height: 360, borderRadius: 180,
    backgroundColor: '#873FA8', opacity: 0.18, top: -180, right: -160,
  },
  background2: {
    position: 'absolute', width: 300, height: 300, borderRadius: 150,
    backgroundColor: '#C34F82', opacity: 0.1, bottom: -120, left: -130,
  },
  content: { padding: 24, paddingTop: 50, paddingBottom: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerSmall: { color: '#BA91CB', fontSize: 10, fontWeight: '900', letterSpacing: 3 },
  counter: { color: colors.white, fontWeight: '900', marginTop: 4 },
  closeButton: {
    width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.09)',
    alignItems: 'center', justifyContent: 'center',
  },
  closeButtonText: { color: colors.white, fontSize: 27, lineHeight: 30 },
  progressBackground: {
    height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10,
    marginTop: 26, overflow: 'hidden',
  },
  progressBar: { height: '100%', backgroundColor: '#D79CE9', borderRadius: 10 },
  stars: { color: '#D6B0E3', textAlign: 'center', fontSize: 18, letterSpacing: 7, marginTop: 50 },
  question: {
    color: colors.white, fontSize: 30, lineHeight: 39, fontWeight: '900',
    textAlign: 'center', marginTop: 23, marginBottom: 34,
  },
  answers: { gap: 13 },
  answerButton: {
    minHeight: 82, backgroundColor: 'rgba(255,255,255,0.075)', borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.11)', borderRadius: 23, paddingHorizontal: 16,
    paddingVertical: 15, flexDirection: 'row', alignItems: 'center',
  },
  answerNumber: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center', justifyContent: 'center', marginRight: 13,
  },
  answerNumberText: { color: '#D8B5E5', fontSize: 13, fontWeight: '900' },
  answerText: { flex: 1, color: '#F3EDF5', fontSize: 15, lineHeight: 21, fontWeight: '600' },
  answerArrow: { color: '#927C99', fontSize: 24, marginLeft: 8 },
  hint: { textAlign: 'center', marginTop: 30, color: '#786A80', fontSize: 12, fontStyle: 'italic' },
});
