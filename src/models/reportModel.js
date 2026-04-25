import { pool } from '../config/db.js';

export const ReportModel = {
  async getLibraryStats() {
    try {
      // Get total books
      const booksResult = await pool.query('SELECT COUNT(*) as total FROM books');
      const totalBooks = parseInt(booksResult.rows[0].total);

      // Get total authors
      const authorsResult = await pool.query('SELECT COUNT(*) as total FROM authors');
      const totalAuthors = parseInt(authorsResult.rows[0].total);

      // Get total categories
      const categoriesResult = await pool.query('SELECT COUNT(*) as total FROM categories');
      const totalCategories = parseInt(categoriesResult.rows[0].total);

      // Get total borrowed (status = BORROWED)
      const borrowedResult = await pool.query(
        `SELECT COUNT(*) as total FROM loans WHERE status = 'BORROWED'`
      );
      const totalBorrowed = parseInt(borrowedResult.rows[0].total);

      return {
        totalBooks,
        totalAuthors,
        totalCategories,
        totalBorrowed
      };
    } catch (error) {
      throw error;
    }
  }
};
