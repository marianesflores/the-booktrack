import { View, TextInput, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';

interface Props {
  titulo: string;
  setTitulo: (texto: string) => void;
  autor: string;
  setAutor: (texto: string) => void;
  genero: string;
  setGenero: (texto: string) => void;
  status: string;
  setStatus: (texto: string) => void;
  nota: string;
  setNota: (texto: string) => void;
  anotacoes: string;
  setAnotacoes: (texto: string) => void;
  onSalvar: () => void;
  editando: boolean;
}

export default function BookForm(props: Props) {
  return (
    <View>
      <TextInput 
        placeholder="Nome do livro" 
        value={props.titulo} 
        onChangeText={props.setTitulo} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Autor" 
        value={props.autor} 
        onChangeText={props.setAutor} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Gênero" 
        value={props.genero} 
        onChangeText={props.setGenero} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Status (Quero Ler, Lendo ou Concluído)" 
        value={props.status} 
        onChangeText={props.setStatus} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Nota (1 a 5)" 
        value={props.nota} 
        onChangeText={props.setNota} 
        style={styles.input} 
      />
      <TextInput 
        placeholder="Anotações" 
        value={props.anotacoes} 
        onChangeText={props.setAnotacoes} 
        multiline={true} 
        style={[styles.input, styles.inputArea]} 
      />

      <CustomButton
        titulo={props.editando ? 'Salvar Alterações' : 'Adicionar Livro'}
        onPress={props.onSalvar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#FFC1D9',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  inputArea: {
    height: 100,
    textAlignVertical: 'top',
  },
});