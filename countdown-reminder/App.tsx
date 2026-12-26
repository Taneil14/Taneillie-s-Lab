
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Countdown Reminder
      </Text>

      <Text style={styles.subtitle}>
        Make every moment count.
      </Text>

      <View style={styles.card}>
        <Text style={styles.eventName}>
          Graduation
        </Text>

        <Text style={styles.countdown}>
          150
        </Text>

        <Text style={styles.days}>
          Days Remaining
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => Alert.alert('Add Reminder')}
      >
        <Text style={styles.buttonText}>
          + Add Countdown
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#172554',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 25,
  },

  eventName: {
    fontSize: 22,
    fontWeight: '600',
    color: '#172554',
  },

  countdown: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 10,
  },

  days: {
    fontSize: 16,
    color: '#64748B',
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
