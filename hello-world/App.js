import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';

import { ERAS } from './src/data/eras';
import { QUIZ } from './src/data/quiz';
import HomeScreen from './src/screens/HomeScreen';
import QuizScreen from './src/screens/QuizScreen';
import ResultScreen from './src/screens/ResultScreen';
import { colors } from './src/theme/colors';

const createEmptyScores = () =>
  Object.fromEntries(ERAS.map(({ id }) => [id, 0]));

export default function App() {
  const [screen, setScreen] = useState('home');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scores, setScores] = useState(createEmptyScores);
  const [resultId, setResultId] = useState(null);

  const resultEra = useMemo(
    () => ERAS.find(({ id }) => id === resultId),
    [resultId]
  );

  function openQuiz() {
    setQuestionIndex(0);
    setResultId(null);
    setScores(createEmptyScores());
    setScreen('quiz');
  }

  function answerQuestion(answer) {
    const updatedScores = { ...scores };

    answer.scores.forEach((eraId) => {
      updatedScores[eraId] = (updatedScores[eraId] ?? 0) + 1;
    });

    setScores(updatedScores);

    if (questionIndex < QUIZ.length - 1) {
      setQuestionIndex((current) => current + 1);
      return;
    }

    const highestScore = Math.max(...Object.values(updatedScores));
    const finalists = ERAS.filter(
      ({ id }) => updatedScores[id] === highestScore
    );
    const selected = finalists[Math.floor(Math.random() * finalists.length)];

    setResultId(selected.id);
    setScreen('result');
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      {screen === 'home' && <HomeScreen onStartQuiz={openQuiz} />}

      {screen === 'quiz' && (
        <QuizScreen
          questionIndex={questionIndex}
          onAnswer={answerQuestion}
          onClose={() => setScreen('home')}
        />
      )}

      {screen === 'result' && resultEra && (
        <ResultScreen
          era={resultEra}
          onRestart={openQuiz}
          onGoHome={() => setScreen('home')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
