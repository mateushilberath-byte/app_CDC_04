import React from 'react';
import { View } from 'react-native';
import { style } from './src/stylesheet/style';
import Cabeca from './src/Cabeca';
import Conteudo from './src/Conteudo';

function App() {
  let author = "Mateus Hilberath Costa";
  let date = "10/04/2026";

  return (
    <View id='background' style={style.back}>
      <Cabeca/>
      <Conteudo/>
    </View>
  );
}

export default App;