import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import BookCard from '@/components/BookCard';
import BookForm from '@/components/BookForm';
import CustomButton from '@/components/CustomButton';

import {
  adicionarLivro,
  atualizarLivro,
  criarTabela,
  listarLivros,
  Livro,
  removerLivro,
} from '@/database/database';

export default function HomeScreen() {
  const params = useLocalSearchParams();
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [genero, setGenero] = useState('');
  const [status, setStatus] = useState('');
  const [nota, setNota] = useState('');
  const [anotacoes, setAnotacoes] = useState('');
  const [foto, setFoto] = useState('');

  const [livros, setLivros] = useState<Livro[]>([]);
  const [idEditando, setIdEditando] = useState<number | null>(null);

  useEffect(() => {
    criarTabela();
    if (params.foto) {
      setFoto(params.foto as string);
    }
    carregarLivros();
  }, []);

  function carregarLivros() {
    const dados = listarLivros();
    setLivros(dados);
  }

  function limparCampos() {
    setTitulo('');
    setAutor('');
    setGenero('');
    setStatus('');
    setNota('');
    setAnotacoes('');
    setFoto('');
    setIdEditando(null);
  }

  function salvarLivro() {
    if (titulo === '') {
      return;
    }

    if (idEditando === null) {
      adicionarLivro(titulo, autor, genero, status, nota, anotacoes, foto);
    } else {
      atualizarLivro(
        idEditando,
        titulo,
        autor,
        genero,
        status,
        nota,
        anotacoes,
        foto
      );
    }

    carregarLivros();
    limparCampos();
  }

  function editarLivro(livro: Livro) {
    setIdEditando(livro.id);
    setTitulo(livro.titulo);
    setAutor(livro.autor);
    setGenero(livro.genero);
    setStatus(livro.status);
    setNota(livro.nota);
    setAnotacoes(livro.anotacoes);
    setFoto(livro.foto || '');
  }

  function excluirLivro(id: number) {
    removerLivro(id);
    carregarLivros();
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>Book</Text>
      <Text style={styles.tituloTrack}>TRACK</Text>
      <Text style={styles.descricao}>SEU APP DE LIVROS</Text>

      <BookForm
        titulo={titulo}
        setTitulo={setTitulo}
        autor={autor}
        setAutor={setAutor}
        genero={genero}
        setGenero={setGenero}
        status={status}
        setStatus={setStatus}
        nota={nota}
        setNota={setNota}
        anotacoes={anotacoes}
        setAnotacoes={setAnotacoes}
        onSalvar={salvarLivro}
        editando={idEditando !== null}
      />

      <CustomButton
        titulo="📷 Tirar foto da capa"
        onPress={() => router.push('/camera')}
      />

      <Text style={styles.subtitulo}>Minha Biblioteca</Text>

      {livros.map((livro) => (
        <BookCard
          key={livro.id}
          livro={livro}
          onEditar={() => editarLivro(livro)}
          onExcluir={() => excluirLivro(livro.id)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4C9D6',
    padding: 20,
  },


  titulo: {
    textAlign: 'center',
    color: '#3E2723',
    fontSize: 56,
    fontFamily: 'serif',
    fontWeight: '600',
    marginTop: 5,
  },

  tituloTrack: {
    textAlign: 'center',
    color: '#3E2723',
    fontSize: 46,
    fontFamily: 'serif',
    fontWeight: '600',
    letterSpacing: 2,
    marginTop: -10,
  },

  descricao: {
    textAlign: 'center',
    color: '#3E2723',
    fontSize: 14,
    letterSpacing: 3,
    marginBottom: 25,
    fontWeight: '600',
  },

  subtitulo: {
    fontSize: 28,
    marginTop: 25,
    marginBottom: 15,
    color: '#3E2723',
    fontFamily: 'serif',
    textAlign: 'center',
    fontWeight: '600',
  },
});