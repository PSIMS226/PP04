import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const services = [
  {
    name: 'Network Security Check',
    description: 'Review routers, firewalls, Wi-Fi settings, and basic network risks.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/network-security.jpg',
  },
  {
    name: 'Device Setup',
    description: 'Set up laptops, software, accounts, and security settings.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/device-setup.jpg',
  },
  {
    name: 'Data Backup Plan',
    description: 'Create a backup process to protect important business files.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/data-backup.jpg',
  },
  {
    name: 'Cybersecurity Training',
    description: 'Teach employees how to avoid phishing, scams, and weak passwords.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/cyber-training.jpg',
  },
  {
    name: 'System Monitoring',
    description: 'Monitor devices and systems for downtime or unusual activity.',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/system-monitoring.jpg',
  },
];

export default function Menu() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Service Catalog</Text>

      {services.map((service, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: service.image }} style={styles.image} />
          <Text style={styles.name}>{service.name}</Text>
          <Text style={styles.description}>{service.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    padding: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#12355B',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#F8FBFD',
    padding: 15,
    borderRadius: 12,
    marginBottom: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BFD7EA',
  },
  image: {
    width: 150,
    height: 110,
    borderRadius: 10,
  },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#12355B',
    marginTop: 10,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    marginTop: 6,
    color: '#1F2933',
  },
});