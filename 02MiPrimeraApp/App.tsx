import React from 'react'
import { SafeAreaView } from 'react-native'
import BoxObjectmodelScreen from './src/screens/BoxObjectmodelScreen'
import { ContadorScreen } from './src/screens/ContadorScreen'
import DimensionesScreen from './src/screens/DimensionesScreen'
import FlexScreen from './src/screens/FlexScreen'
import { HolaMundoScreen } from './src/screens/HolaMundoScreen'
import PositionScreen from './src/screens/PositionScreen'
import TareaScreen from './src/screens/TareaScreen'


export const App = () => {
  return (
    <SafeAreaView 
    style={{flex: 1,
    backgroundColor: '#28425B'}}>
      <TareaScreen />
    </SafeAreaView>
  )
}
