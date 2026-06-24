import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('booktrack.db');

export type Livro = {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  status: string;
  nota: string;
  anotacoes: string;
  foto: string;
};

export function criarTabela() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS livros (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT,
      autor TEXT,
      genero TEXT,
      status TEXT,
      nota TEXT,
      anotacoes TEXT,
      foto TEXT
    );
  `);

  try {
    db.execSync(`ALTER TABLE livros ADD COLUMN foto TEXT;`);
  } catch (erro) {
    // coluna já existe
  }
}

export function adicionarLivro(
  titulo: string,
  autor: string,
  genero: string,
  status: string,
  nota: string,
  anotacoes: string,
  foto: string
) {
  db.runSync(
    `INSERT INTO livros (titulo, autor, genero, status, nota, anotacoes, foto)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [titulo, autor, genero, status, nota, anotacoes, foto]
  );
}

export function listarLivros(): Livro[] {
  return db.getAllSync('SELECT * FROM livros ORDER BY id DESC') as Livro[];
}

export function atualizarLivro(
  id: number,
  titulo: string,
  autor: string,
  genero: string,
  status: string,
  nota: string,
  anotacoes: string,
  foto: string
) {
  db.runSync(
    `UPDATE livros
     SET titulo = ?, autor = ?, genero = ?, status = ?, nota = ?, anotacoes = ?, foto = ?
     WHERE id = ?`,
    [titulo, autor, genero, status, nota, anotacoes, foto, id]
  );
}

export function removerLivro(id: number) {
  db.runSync('DELETE FROM livros WHERE id = ?', [id]);
}

export default db;