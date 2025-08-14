import express from 'express';
import bookRoutes from './routes/book.routes';
import authorRoutes from './routes/author.routes';
import { errorMiddleware } from './middlewares/error.middleware';
import { setupSwagger } from './config/swagger';

const app = express();

app.use(express.json());

setupSwagger(app);

app.use('/api/books', bookRoutes);
app.use('/api/authors', authorRoutes);

app.use(errorMiddleware);

export default app;