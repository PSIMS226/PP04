import React, { useState } from 'react';
import { Text, Image, ScrollView, StyleSheet, View, Button } from 'react-native';

const tips = [
  'Use a different password for every important account.',
  'Turn on multi-factor authentication whenever possible.',
  'Do not click links from suspicious emails or text messages.',
  'Back up important files before your device fails.',
  'Update software regularly to reduce security risks.',
];

export default function Others() {
  const [tip, setTip] = useState('Press the button to generate a cybersecurity tip.');

  function generateTip() {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Cyber Safety Tip Generator</Text>

      <Image
        source={{
          uri: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/cyber-tip.jpg',
        }}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.tip}>{tip}</Text>
      </View>

      <Button title="Generate Tip" onPress={generateTip} />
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
    fontSize: 27,
    fontWeight: 'bold',
    color: '#12355B',
    textAlign: 'center',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#F8FBFD',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#BFD7EA',
  },
  tip: {
    fontSize: 18,
    color: '#0B1F33',
    textAlign: 'center',
    lineHeight: 25,
  },
});