import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';

const CustomPressable = ({ emoji }) => {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.emoji}>{emoji}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    margin: 10,
  },
  emoji: {
    fontSize: 40,
  },
});

export default CustomPressable;
