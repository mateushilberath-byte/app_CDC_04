import React from 'react';
import { View, Text, Image } from 'react-native';
import { style } from './stylesheet/style';
function ItemNoticia(props) {
  let titulo = props.titulo;
  let manchete = props.manchete;
  let data = props.data;
  let imagemSource = props.imagem;

  return (
    <View style={style.noticiaItem}>
      <Text style={style.noticiaTitulo}>{titulo}</Text>
      <View style={style.noticiaMancheteContainer}>
        <Text style={style.noticiaMancheteTexto}>{manchete}</Text>
        <Image source={imagemSource} style={style.noticiaImagem} />
      </View>
      <Text style={style.noticiaData}>{data}</Text>
    </View>
  );
}

export default ItemNoticia;