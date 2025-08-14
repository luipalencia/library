import { Router,  } from 'express';
import * as authorController from '../controllers/author.controller';
import { validateDTO } from '../middlewares/validate.middleware';
import { CreateAuthorDTO } from '../dtos/author.dto';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Authors
 *   description: OPs with authors
 */

/**
 * @swagger
 * /authors:
 *   post:
 *     summary: Create a new author
 *     tags: [Authors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Author created successfully
 */
router.post('/', validateDTO(CreateAuthorDTO), authorController.createAuthor);

/**
 * @swagger
 * /authors:
 *   get:
 *     summary: Get the authors
 *     tags: [Authors]
 *     responses:
 *       200:
 *         description: List of authors
 */
router.get('/', authorController.getAuthors);

export default router;