import React from 'react'
import { Text, View, StyleSheet } from 'react-native';

const BoxObjectmodelScreen = () => {
  return (
    <View style={styles.constainer}>
      <Text style={styles.title}>Box Object Model</Text>
    </View>
  )
}

export default BoxObjectmodelScreen

const styles = StyleSheet.create({
  constainer: {
    flex: 1,
    backgroundColor: 'red'
  },
  title: {
    paddingHorizontal: 100,
    paddingVertical: 20,
    fontSize: 20,
    marginHorizontal:20,
    borderWidth: 10
  }
});