import { LoanModel } from '../models/loanModel.js';

export const LoanController = {
  async createLoan(req, res) {
    const { book_id, member_id, due_date } = req.body;
    try {
      const loan = await LoanModel.createLoan(book_id, member_id, due_date);
      res.status(201).json({
        message: "Peminjaman berhasil dicatat!",
        data: loan
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async getLoans(req, res) {
    try {
      const loans = await LoanModel.getAllLoans();
      res.json(loans);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getLoanById(req, res) {
    try {
      const { id } = req.params;
      const loan = await LoanModel.getById(id);
      if (!loan) {
        return res.status(404).json({ error: 'Peminjaman tidak ditemukan' });
      }
      res.json(loan);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async returnBook(req, res) {
    try {
      const { loan_id } = req.params;
      const result = await LoanModel.returnBook(loan_id);
      res.json({
        message: "Buku berhasil dikembalikan!",
        data: result
      });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async deleteLoan(req, res) {
    try {
      const { id } = req.params;
      const loan = await LoanModel.delete(id);
      if (!loan) {
        return res.status(404).json({ error: 'Peminjaman tidak ditemukan' });
      }
      res.json({ message: 'Peminjaman berhasil dihapus', data: loan });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
