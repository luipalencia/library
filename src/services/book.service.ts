import Book from '../models/book.model';
import Author from '../models/author.model';

export const createBook = async (data: any) => {
  const book = await Book.create(data);
  return book;
};

export const getBooks = async () => {
  return Book.find().populate('authors');
};

export const getAvgPagesPerChapter = async () => {
  const books = await Book.find();
  if (books.length === 0) return 0;
  const total = books.reduce((sum, b) => sum + b.pages / b.chapters, 0);
  return total / books.length;
};

