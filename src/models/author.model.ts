import { Schema, model } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const authorSchema = new Schema({
  id: { type: String, default: uuidv4, unique: true },
  name: { type: String, required: true },
  books: [{ type: Schema.Types.ObjectId, ref: 'Book' }]
});

export default model('Author', authorSchema);