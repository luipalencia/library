import { Request, Response, NextFunction } from 'express';
import * as bookService from '../services/book.service';

export const createBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookResult = await bookService.createBook(req.body);
    res.status(201).json(bookResult);
  } catch (error) {
    next(error);
  }
};

export const getBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booksResults = await bookService.getBooks();
    res.json(booksResults);
  } catch (error) {
    next(error);
  }
};

export const getAvgPages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const avg = await bookService.getAvgPagesPerChapter();
    res.json({ avgPagesPerChapter: avg });
  } catch (error) {
    next(error);
  }
};