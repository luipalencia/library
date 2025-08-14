import { Request, Response, NextFunction } from 'express';
import * as authService from '../services/author.service';

export const createAuthor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorName = await authService.createAuthor(req.body);
    res.status(201).json(authorName);
  } catch (error) {
    next(error);
  }
};

export const getAuthors = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authorsResult = await authService.getAuthors();
    res.json(authorsResult);
  } catch (error) {
    next(error);
  }
};