import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Button } from 'react-native';

const offers = [
  {
    title: 'Free Security Scan',
    description: 'Get a free basic security scan with any service request.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/network-security.jpg',
  },
  {
    title: 'Password Safety Week',
    description: '20% off cybersecurity training for small businesses.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/password-offer.jpg',
  },
  {
    title: 'Backup Bundle',
    description: 'Request backup planning and get a free recovery checklist.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/backup-offer.jpg',
  },
];

export default function Offers() {
  const [offer, setOffer] = useState(offers[0]);

  function showRandomOffer() {
    const randomIndex = Math.floor(Math.random() * offers.length);
    setOffer(offers[randomIndex]);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Weekly Tech Offer</Text>

      <Image source={{ uri: offer.image }} style={styles.image} />

      <Text style={styles.offerTitle}>{offer.title}</Text>
      <Text style={styles.description}>{offer.description}</Text>

      <View style={styles.buttonBox}>
        <Button title="See Weekly Offer" onPress={showRandomOffer} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#12355B',
    marginBottom: 20,
    textAlign: 'center',
  },
  image: {
    width: 190,
    height: 145,
    borderRadius: 12,
    marginBottom: 15,
  },
  offerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0B1F33',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#AA4A44',
    textAlign: 'center',
    marginTop: 8,
  },
  buttonBox: {
    marginTop: 22,
  },
});