import React, { useState } from 'react';
import { Text, TextInput, Button, Alert, ScrollView, StyleSheet, View } from 'react-native';

export default function Feedback() {
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState('');

  function submitFeedback() {
    Alert.alert('Thanks for your feedback!', `Rating: ${rating}\nFeedback: ${feedback}`);

    setFeedback('');
    setRating('');
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Service Feedback</Text>

      <Text style={styles.label}>Your Feedback:</Text>
      <TextInput
        style={styles.input}
        placeholder="Tell us about your experience..."
        value={feedback}
        onChangeText={setFeedback}
      />

      <Text style={styles.label}>Rating (1-5):</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter a rating"
        value={rating}
        onChangeText={setRating}
        keyboardType="numeric"
      />

      <View style={styles.buttonBox}>
        <Button title="Submit" onPress={submitFeedback} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#12355B',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0B1F33',
    marginTop: 15,
  },
  input: {
    backgroundColor: '#F8FBFD',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    marginTop: 8,
    color: '#0B1F33',
  },
  buttonBox: {
    marginTop: 30,
  },
});