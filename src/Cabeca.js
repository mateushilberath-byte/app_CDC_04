import React from 'react';
import { View, Text } from 'react-native';
import { style } from './stylesheet/style';

function Cabeca() {
  return (
    <View style={style.head}>

      <View style={style.botaoFalso}>
        <Text style={style.textoBotao}>Veja mais no portal</Text>
      </View>

      <Text style={style.subtexto}>
        cadastre-se, comente, saiba mais
      </Text>

    </View>
  );
}

export default Cabeca;