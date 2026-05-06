import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Button, Alert } from 'react-native';

const services = [
  {
    name: 'Network Security Check',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/network-security.jpg',
  },
  {
    name: 'Device Setup',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/device-setup.jpg',
  },
  {
    name: 'Data Backup Plan',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/data-backup.jpg',
  },
  {
    name: 'Cybersecurity Training',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/cyber-training.jpg',
  },
  {
    name: 'System Monitoring',
    image: 'https://raw.githubusercontent.com/PSIMS226/CIS340/main/PP04/images/system-monitoring.jpg',
  },
];

export default function Orders() {
  const [counts, setCounts] = useState([0, 0, 0, 0, 0]);

  function increase(index) {
    const updatedCounts = [...counts];
    updatedCounts[index]++;
    setCounts(updatedCounts);
  }

  function decrease(index) {
    const updatedCounts = [...counts];

    if (updatedCounts[index] > 0) {
      updatedCounts[index]--;
    }

    setCounts(updatedCounts);
  }

  function placeOrder() {
    let summary = '';

    services.forEach((service, index) => {
      if (counts[index] > 0) {
        summary += `${service.name}: ${counts[index]}\n`;
      }
    });

    if (summary === '') {
      Alert.alert('Service Request', 'No services selected.');
    } else {
      Alert.alert('Service Request Summary', summary);
    }
  }

  function resetOrder() {
    setCounts([0, 0, 0, 0, 0]);
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Request IT Services</Text>

      {services.map((service, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.name}>{service.name}</Text>

          <Image source={{ uri: service.image }} style={styles.image} />

          <View style={styles.counterRow}>
            <Button title="-" onPress={() => decrease(index)} />
            <Text style={styles.count}>{counts[index]}</Text>
            <Button title="+" onPress={() => increase(index)} />
          </View>
        </View>
      ))}

      <View style={styles.buttonBox}>
        <Button title="Submit Service Request" onPress={placeOrder} />
      </View>

      <View style={styles.buttonBox}>
        <Button title="Reset" color="#AA4A44" onPress={resetOrder} />
      </View>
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
    fontSize: 27,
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
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#12355B',
    textAlign: 'center',
    marginBottom: 10,
  },
  image: {
    width: 130,
    height: 95,
    borderRadius: 10,
    marginBottom: 12,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  count: {
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 18,
    color: '#0B1F33',
  },
  buttonBox: {
    marginVertical: 10,
  },
});