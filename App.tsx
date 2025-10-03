import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';

type Question = {
  question: string;
  options: string[];
  answer: number;
};

const questions: Question[] = [
  { question: '1. What is the size of int in Java?', options: ['16 bit', '32 bit', '64 bit', 'Depends on OS'], answer: 1 },
  { question: '2. Which keyword is used to inherit a class in Java?', options: ['implements', 'extends', 'inherits', 'super'], answer: 1 },
  { question: '3. Which method is the entry point of a Java program?', options: ['main()', 'start()', 'run()', 'init()'], answer: 0 },
  { question: '4. Which of these is not a Java access modifier?', options: ['public', 'private', 'protected', 'friendly'], answer: 3 },
  { question: '5. Which data type is used to create a true/false value?', options: ['int', 'boolean', 'float', 'char'], answer: 1 },
  { question: '6. Which of these is used to handle exceptions in Java?', options: ['try-catch', 'if-else', 'switch', 'for loop'], answer: 0 },
  { question: '7. What is the default value of an object reference in Java?', options: ['0', 'null', 'undefined', 'empty string'], answer: 1 },
  { question: '8. Which of these is a valid Java identifier?', options: ['1variable', 'variable_1', 'var-iable', 'void'], answer: 1 },
  { question: '9. Which keyword is used to prevent inheritance in Java?', options: ['static', 'final', 'super', 'const'], answer: 1 },
  { question: '10. Which of these is a loop structure in Java?', options: ['if', 'while', 'switch', 'try'], answer: 1 },
];

type RootStackParamList = {
  Quiz: undefined;
  Result: undefined;
};

type QuizScreenNavProp = NativeStackNavigationProp<RootStackParamList, 'Quiz'>;
type ResultScreenNavProp = NativeStackNavigationProp<RootStackParamList, 'Result'>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (index: number, navigation: QuizScreenNavProp) => {
    if (index === questions[currentIndex].answer) setScore(score + 1);

    if (currentIndex + 1 < questions.length) setCurrentIndex(currentIndex + 1);
    else navigation.navigate('Result');
  };

  const QuizScreen = ({ navigation }: { navigation: QuizScreenNavProp }) => {
    const q = questions[currentIndex];
    return (
      <View style={styles.container}>
        <Text style={styles.counter}>
          Question {currentIndex + 1} / {questions.length}
        </Text>
        <View style={styles.card}>
          <Text style={styles.question}>{q.question}</Text>
          <ScrollView style={{ width: '100%' }} contentContainerStyle={{ paddingVertical: 10 }}>
            {q.options.map((option, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.optionButton}
                onPress={() => handleAnswer(idx, navigation)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    );
  };

  const ResultScreen = ({ navigation }: { navigation: ResultScreenNavProp }) => {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.question}>Your Score</Text>
          <Text style={styles.score}>{score} / {questions.length}</Text>
          <TouchableOpacity
            style={[styles.optionButton, { backgroundColor: '#00C853' }]}
            onPress={() => {
              setScore(0);
              setCurrentIndex(0);
              navigation.replace('Quiz');
            }}
          >
            <Text style={styles.optionText}>Restart Quiz</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Quiz" component={QuizScreen} />
        <Stack.Screen name="Result" component={ResultScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1F28', // Dark modern background
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#2A2C36', // Dark card color
    borderRadius: 25,
    padding: 25,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 12,
  },
  question: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700', // Gold question text
    textAlign: 'center',
    marginBottom: 20,
  },
  optionButton: {
    backgroundColor: '#4a90e2',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 20,
    marginVertical: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
  optionText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  counter: {
    fontSize: 16,
    marginBottom: 15,
    color: '#BBBBBB',
  },
  score: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#00FFAA', // Neon green score
  },
});
