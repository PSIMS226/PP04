import React from 'react';
import { Text, Image, ScrollView, StyleSheet } from 'react-native';

export default function Info() {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{
          uri: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/cyber-banner.jpg',
        }}
        style={styles.image}
      />

      <Text style={styles.title}>CyberShield IT Services</Text>

      <Text style={styles.heading}>Location:</Text>
      <Text style={styles.text}>Fort Collins, Colorado</Text>

      <Text style={styles.heading}>About Us:</Text>
      <Text style={styles.text}>
        CyberShield IT Services helps small businesses protect their networks,
        secure company devices, monitor systems, and recover from technical
        problems quickly.
      </Text>

      <Text style={styles.heading}>Contact:</Text>
      <Text style={styles.text}>Email: support@cybershield.com</Text>
      <Text style={styles.text}>Phone: (970) 555-3400</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#EAF2F8',
  },
  image: {
    width: '100%',
    height: 190,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#12355B',
    textAlign: 'center',
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0B1F33',
    marginTop: 15,
  },
  text: {
    fontSize: 16,
    marginTop: 6,
    lineHeight: 23,
    color: '#1F2933',
  },
});