import Author from '../models/author.model';

export const createAuthor = async (data: any) => {
  return Author.create(data);
};

export const getAuthors = async () => {
  return Author.find().populate('books');
};

