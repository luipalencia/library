import { Router } from 'express';
import * as bookController from '../controllers/book.controller';
import { validateDTO } from '../middlewares/validate.middleware';
import { CreateBookDTO } from '../dtos/book.dto';

const router = Router();

router.post('/', validateDTO(CreateBookDTO), bookController.createBook);
router.get('/', bookController.getBooks);
router.get('/avg-pages', bookController.getAvgPages);

export default router;