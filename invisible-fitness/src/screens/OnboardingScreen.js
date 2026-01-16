import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';

const QUESTIONS = [
  {
    id: 'bio_clock',
    title: 'Bio-Rhythm Check',
    question: "When are you most likely to conquer the world?",
    options: [
      { label: "5 AM. I am a monster.", value: 'early_bird' },
      { label: "Lunchtime. I need an escape.", value: 'mid_day' },
      { label: "2 AM. Chaos is my fuel.", value: 'night_owl' },
      { label: "I am essentially a sloth until further notice.", value: 'low_energy' },
    ],
  },
  {
    id: 'barrier',
    title: 'Fear Factor',
    question: "What is the Final Boss of fitness for you?",
    options: [
      { label: "People looking at me.", value: 'social_anxiety' },
      { label: "Getting sweaty and then having to shower.", value: 'sensory' },
      { label: "I don't know what I'm doing.", value: 'knowledge' },
      { label: "Boredom. Literal death by boredom.", value: 'boredom' },
    ],
  },
];

export default function OnboardingScreen({ navigation }) {
  const [step, setStep] = useState(0); // 0: Intro, 1+: Questions, Last: Result
  const [answers, setAnswers] = useState({});

  const handleAnswer = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    setStep(prev => prev + 1);
  };

  const calculatePersona = () => {
    // Simple logic for prototype
    const { bio_clock, barrier } = answers;
    if (barrier === 'social_anxiety') return "Shadow Dancer";
    if (bio_clock === 'low_energy') return "Energy Conservationist";
    if (barrier === 'boredom') return "Chaos Mage";
    return "Stealth Agent";
  };

  const renderIntro = () => (
    <View style={styles.container}>
      <Text style={styles.title}>Loading Character...</Text>
      <Text style={styles.body}>
        Forget BMI and calorie counting. We're here to figure out why you hate the gym and how to trick your brain into liking movement.
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => setStep(1)}>
        <Text style={styles.buttonText}>Let's Hack the System</Text>
      </TouchableOpacity>
    </View>
  );

  const renderQuestion = () => {
    const qIndex = step - 1;
    if (qIndex >= QUESTIONS.length) {
       // Should not happen if logic is correct, but handles transition to result
       return renderResult();
    }
    const q = QUESTIONS[qIndex];

    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.subtitle}>{q.title}</Text>
        <Text style={styles.question}>{q.question}</Text>
        {q.options.map((opt, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionButton}
            onPress={() => handleAnswer(q.id, opt.value)}
          >
            <Text style={styles.optionText}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  const renderResult = () => {
    const persona = calculatePersona();
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Analysis Complete.</Text>
        <Text style={styles.body}>You are a...</Text>
        <Text style={styles.personaTitle}>{persona}</Text>
        <Text style={styles.body}>
          Your mission profile has been updated to match your style. Low stakes, high reward.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.replace('Main')}
        >
          <Text style={styles.buttonText}>Accept Mission</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {step === 0 && renderIntro()}
      {step > 0 && step <= QUESTIONS.length && renderQuestion()}
      {step > QUESTIONS.length && renderResult()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#888',
    marginBottom: 8,
    textAlign: 'center',
  },
  question: {
    fontSize: 22,
    marginBottom: 32,
    color: '#444',
    textAlign: 'center',
    lineHeight: 30,
  },
  body: {
    fontSize: 18,
    lineHeight: 26,
    color: '#555',
    marginBottom: 32,
    textAlign: 'center',
  },
  personaTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#6200ee',
    marginBottom: 32,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#333',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  optionButton: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#eee',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});
