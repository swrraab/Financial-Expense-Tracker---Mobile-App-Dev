import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function HomeScreen() {
  const handleEmojiClick = (emoji) => {
    if (emoji === 'great') {
      Alert.alert('Great!');
    } else if (emoji === 'ok') {
      Alert.alert("That's ok!");
    } else {
      Alert.alert('You tried!!');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Expense Tracker</Text>
      </View>
      <Text style={styles.question}>How well do you think you handled your money today?</Text>

      <View style={styles.emojiContainer}>
        <TouchableOpacity onPress={() => handleEmojiClick('great')}>
          <Text style={styles.emoji}>😃</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleEmojiClick('ok')}>
          <Text style={styles.emoji}>😓</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleEmojiClick('try')}>
          <Text style={styles.emoji}>🙂</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e2efda',
  },
  titleContainer: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },
  titleText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
  },
  question: {
    fontSize: 16,
    marginBottom: 20,
  },
  emojiContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
  },
  emoji: {
    fontSize: 40,
  },
});
