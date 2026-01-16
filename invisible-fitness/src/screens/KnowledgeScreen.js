import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const KNOWLEDGE_DROPS = [
  { id: '1', title: 'The 5 Minute Myth', body: "Did you know? Doing 5 squats is infinitely better than planning 50 and doing 0." },
  { id: '2', title: 'Metabolism 101', body: "Science Fact: Your metabolism doesn't hate you, it's just napping. Wake it up with a stretch." },
  { id: '3', title: 'Sleep & Gains', body: "Sleeping is literally when your muscles grow. You are training while dreaming." },
  { id: '4', title: 'Water Buff', body: "+10 Stamina for every glass of water. It's simple math." },
];

export default function KnowledgeScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardBody}>{item.body}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Intel Database</Text>
      </View>
      <FlatList
        data={KNOWLEDGE_DROPS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 24,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#6200ee',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  cardBody: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
});
