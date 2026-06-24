import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Livro } from '@/database/database';

type Props = {
  livro: Livro;
  onEditar: () => void;
  onExcluir: () => void;
};

export default function BookCard({ livro, onEditar, onExcluir }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{livro.titulo}</Text>

      {livro.foto ? (
        <Image source={{ uri: livro.foto }} style={styles.capa} />
      ) : null}

      <Text style={styles.info}>Autora: {livro.autor}</Text>
      <Text style={styles.info}>Gênero: {livro.genero}</Text>
      <Text style={styles.info}>Status: {livro.status}</Text>
      <Text style={styles.info}>Nota: {livro.nota}</Text>
      <Text style={styles.info}>Comentário: {livro.anotacoes}</Text>

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.botaoEditar} onPress={onEditar}>
          <Text style={styles.textoBotao}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoExcluir} onPress={onExcluir}>
          <Text style={styles.textoBotao}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF8FA',
    width: 350,
    alignSelf: 'center',
    padding: 18,
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E8B8C6',
  },

  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4A2C33',
    textAlign: 'center',
    marginBottom: 15,
  },

  capa: {
    width: 190,
    height: 240,
    borderRadius: 12,
    alignSelf: 'center',
    marginBottom: 15,
    resizeMode: 'cover',
  },

  info: {
    fontSize: 16,
    color: '#4A2C33',
    marginBottom: 4,
  },

  botoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },

  botaoEditar: {
    backgroundColor: '#A56A78',
    padding: 12,
    borderRadius: 12,
    flex: 1,
  },

  botaoExcluir: {
    backgroundColor: '#6B3F46',
    padding: 12,
    borderRadius: 12,
    flex: 1,
  },

  textoBotao: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});