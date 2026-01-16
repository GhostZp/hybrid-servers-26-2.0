import db from '../../database/db';
import {Author} from '../../types/LocalTypes';

const getAllAuthors = () => {
  return db.prepare<unknown[], Author>('SELECT * FROM authors').all();
};

const getAuthor = (id: number) => {
  return db
    .prepare<number, Author>('SELECT * FROM authors WHERE author_id = ?')
    .get(id);
};

export {getAllAuthors, getAuthor};
