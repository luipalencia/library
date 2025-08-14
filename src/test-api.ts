import axios, { AxiosResponse } from "axios";

const API_URL = "http://127.0.0.1:9000/api";


/**
 * Represents an author.
 * @typedef {Object} Author
 * @property {string} _id - Internal database identifier (MongoDB).
 * @property {string} id - Public UUID of the author.
 * @property {string} name - Name of the author.
 */
interface Author {
  _id: string;
  id: string;
  name: string;
}

/**
 * Represents a book.
 * @typedef {Object} Book
 * @property {string} id - Public UUID of the book.
 * @property {string} title - Title of the book.
 * @property {number} chapters - Number of chapters.
 * @property {number} pages - Number of pages.
 * @property {string[]} authors - UUIDs of the book's authors.
 */
interface Book {
  id: string;
  title: string;
  chapters: number;
  pages: number;
  authors: string[];
}

/**
 * Represents the response for average pages per chapter.
 * @typedef {Object} AvgPagesResponse
 * @property {number} averagePagesPerChapter - Calculated average.
 */
interface AvgPagesResponse {
  averagePagesPerChapter: number;
}

/**
 * Script to test the REST API endpoints:
 * - Create an author
 * - List authors
 * - Create a book
 * - List books
 * - Get average pages per chapter
 *
 * this endpont can be run with: `npm run test-api`
 *
 * @returns {Promise<void>} void
 */
async function runTests(): Promise<void> {
  try {
    const newAuthor = { name: "Angelito" };
    const authorRes: AxiosResponse<Author> = await axios.post(
      `${API_URL}/authors`,
      newAuthor
    );
    console.log("Author created:", authorRes.data);
    const authorId = authorRes.data._id;

    const authorsList: AxiosResponse<Author[]> = await axios.get(
      `${API_URL}/authors`
    );
    console.log("List of authors:", authorsList.data);

    const newBook = {
      title: "Mi Jardin",
      chapters: 20,
      pages: 500,
      authors: [authorId],
    };

    const bookRes: AxiosResponse<Book> = await axios.post(
      `${API_URL}/books`,
      newBook
    );
    console.log("Book created:", bookRes.data);
    const bookId = bookRes.data.id;

    const booksList: AxiosResponse<Book[]> = await axios.get(
      `${API_URL}/books`
    );
    console.log("Books created:", booksList.data);

    const avgPagesRes: AxiosResponse<AvgPagesResponse> = await axios.get(
      `${API_URL}/books/avg-pages`
    );
    console.log("Average of pages by chapter:", avgPagesRes.data);

    console.log("---Process finished successfylly---");
  } catch (error: any) {
    if (error.response) {
      console.error("Error in response:", error.response.data);
    } else {
      console.error("Error:", error.message);
    }
  }
}

runTests();
