import db from '../../database/db';
import {Article} from '../../types/LocalTypes';

const getAllArticles = () => {
  return db.prepare<unknown[], Article>('SELECT * FROM articles').all();
};

const getArticle = (id: number | bigint): Article => {
  const result = db
    .prepare('SELECT * FROM articles WHERE article_id = ?')
    .get(id) as Article;
  if (!result) {
    throw new Error('Article not found');
  }
  return result;
};

const createArticle = (article: Omit<Article, 'id'>): Article => {
  const stmt = db
    .prepare(
      'INSERT INTO articles (title, description, author) VALUES (?, ?, ?)',
    )
    .run(article.title, article.description, article.author);
  if (!stmt.lastInsertRowid) {
    throw new Error('Failed to insert article');
  }
  return getArticle(stmt.lastInsertRowid);
};

const updateArticle = (
  article_id: number | bigint,
  title: string,
  description: string,
): Article => {
  const stmt = db
    .prepare(
      'UPDATE articles SET title = ?, description = ? WHERE article_id = ?',
    )
    .run(title, description, article_id);
  if (stmt.changes === 0) {
    throw new Error('Failed to update article');
  }
  return getArticle(article_id);
};

const deleteArticle = (id: number): void => {
  const deleteTransactions = db.transaction((id: number) => {
    db.prepare('DELETE FROM articles WHERE author = ?').run(id);
    const stmt = db.prepare('DELETE FROM articles WHERE article_id = ?').run(id);
    if (stmt.changes === 0) {
      throw new Error('Article not found');
    }
  });

  deleteTransactions(id);
};

export {
  getAllArticles,
  getArticle,
  createArticle,
  updateArticle,
  deleteArticle,
};
