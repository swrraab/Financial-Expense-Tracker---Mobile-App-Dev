import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Keyboard } from 'react-native';
import { saveData } from './storage';

export default function SecondScreen() {
  const [income, setIncome] = useState('');

  const handleSaveIncome = () => {
    saveData('income', income); 
    alert('Income saved!');
    Keyboard.dismiss(); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Income</Text>
      <Text style={styles.question}>What was your income today?</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your income"
        keyboardType="numeric"
        value={income}
        onChangeText={setIncome}
        returnKeyType="done"
        onSubmitEditing={Keyboard.dismiss}
      />
      <Button title="Save Income" onPress={handleSaveIncome} />
      <Text style={styles.tipTitle}>TIP OF THE DAY:</Text>
      <Text style={styles.tip}>Save up for rainy days!</Text>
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
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
  },
  question: {
    fontSize: 16,
    marginBottom: 20,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginBottom: 20,
    width: '80%',
    textAlign: 'center',
  },
  tipTitle: {
    fontSize: 16,
    marginTop: 20,
    fontWeight: 'bold',
  },
  tip: {
    fontSize: 14,
    color: 'green',
  },
});

