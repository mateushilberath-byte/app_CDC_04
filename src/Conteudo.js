import React from "react";
import { ScrollView } from 'react-native';
import { style } from "./stylesheet/style";
import ItemNoticia from "./ItemNoticia";

function Conteudo() {
  let itemConteudo = null;

  let ArrayTitulos = [
    "TECNOLOGIA", 
    "POLÍTICA", 
    "ESPORTES", 
    "ENTRETENIMENTO", 
    "CIÊNCIA"
  ];
  
  let ArrayManchetes = [
    "Nova Inteligência Artificial promete revolucionar a medicina.", 
    "Eleições municipais agitam as capitais brasileiras.", 
    "Seleção Brasileira vence e se classifica para a Copa do Mundo.", 
    "Novo filme de super-herói quebra recordes de bilheteria mundial.", 
    "Descoberta de fósseis de dinossauros inéditos no sertão nordestino."
  ];
  
  let ArrayDatas = [
    "10/04/2026", 
    "09/04/2026", 
    "10/04/2026", 
    "08/04/2026", 
    "10/04/2026"
  ];
  
  let ArrayImagens = [
    require('../img/claudio.jpg'),
    require('../img/menosumdia.jpg'),
    require('../img/unohenrique.png'),
    require('../img/max.jpg'),
    require('../img/levia.jpg')
  ];

  for (let i = 0; i < ArrayTitulos.length; i++) {
    itemConteudo = (
      <>
        {itemConteudo}
        {/* Instancia ItemNoticia passando as props do loop */}
        <ItemNoticia 
          titulo={ArrayTitulos[i]} 
          manchete={ArrayManchetes[i]} 
          data={ArrayDatas[i]} 
          imagem={ArrayImagens[i]}
        />
      </>
    )
  }

  return (
    <ScrollView style={style.noticiaList}>
      {itemConteudo}
    </ScrollView>
  );
}

export default Conteudo;