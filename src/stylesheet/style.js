import { StyleSheet } from "react-native";

const style = StyleSheet.create({
  back: { flex: 1, paddingTop: '30px', backgroundColor: 'grey' },
  head: {
   backgroundColor: '#f5f5f5', 
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonfalse: {
 backgroundColor: '#BC1621',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 4,
  },
  textobotao: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
 subtexto: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
 },
  noticiaList: {
    paddingHorizontal: 15,
    paddingTop: 10,
    backgroundColor: 'white'
  },
  noticiaItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingVertical: 15,
    marginBottom: 10
  },
  noticiaTitulo: {
    fontSize: 16,
    color: '#D10000',
    fontWeight: 'bold',
    marginBottom: 5,
    textTransform: 'uppercase'
  },
  noticiaMancheteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5
  },
  noticiaMancheteTexto: {
    flex: 1,
    fontSize: 18,
    color: '#000',
    fontWeight: 'normal',
    paddingRight: 10 
  },
  noticiaImagem: {
    width: 60,
    height: 60,
    borderRadius: 5
  },
  noticiaData: {
    fontSize: 12,
    color: '#757575',
  }
});

export { style };