import { Schema, model } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const bookSchema = new Schema({
  id: { type: String, default: uuidv4, unique: true },
  title: { type: String, required: true },
  chapters: { type: Number, required: true },
  pages: { type: Number, required: true },
  authors: [{ type: Schema.Types.ObjectId, ref: 'Author' }],
});

export default model('Book', bookSchema);