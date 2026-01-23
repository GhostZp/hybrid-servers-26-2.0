import {NextFunction, Request, Response} from 'express';
import {Author} from '../../types/LocalTypes';
import {
  createAuthor,
  deleteAuthor,
  getAllAuthors,
  getAuthor,
  updateAuthor,
} from '../models/authorModel';
import CustomError from '../../classes/CustomError';

const authorsGet = (
  req: Request,
  res: Response<Author[]>,
  next: NextFunction,
) => {
  try {
    const authors = getAllAuthors();
    res.json(authors);
  } catch (error) {
    next(new CustomError((error as Error).message, 500));
  }
};

const authorGet = (
  req: Request<{id: string}>,
  res: Response<Author>,
  next: NextFunction,
) => {
  try {
    const {id} = req.params;
    const author = getAuthor(Number(id));
    if (!author) {
      next(new CustomError('No author found', 404));
      return;
    }
    res.json(author);
  } catch (error) {
    next(new CustomError((error as Error).message, 500));
  }
};

const authorPost = (
  req: Request<unknown, unknown, Omit<Author, 'author_id'>>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const author = createAuthor(req.body);
    res.status(201).json({
      message: 'Author created successfully',
      author,
    });
  } catch (error) {
    next(new CustomError((error as Error).message, 500));
  }
};

const authorPut = (
  req: Request<{id: string}, unknown, Author>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const author = updateAuthor(
      Number(req.params.id),
      req.body.name,
      req.body.email,
    );
    if (!author) {
      return next(new CustomError('Author not found', 404));
    }

    res.status(200).json({
      message: 'Author updated successfully',
      author,
    });
  } catch (error) {
    next(new CustomError((error as Error).message, 500));
  }
};

const authorDelete = (
  req: Request<{id: string}>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const author = deleteAuthor(Number(req.params.id));

    res.status(200).json({
      message: 'Author deleted successfully',
      author,
    });
  } catch (error) {
    next(new CustomError((error as Error).message, 500));
  }
};

export {authorsGet, authorGet, authorPost, authorPut, authorDelete};
