import express from 'express';
import { LoanController } from '../controllers/loanController.js';

const router = express.Router();

// GET /api/loans - Dapatkan semua peminjaman
router.get('/', LoanController.getLoans);

// GET /api/loans/:id - Dapatkan peminjaman berdasarkan ID
router.get('/:id', LoanController.getLoanById);

// POST /api/loans - Buat peminjaman baru
router.post('/', LoanController.createLoan);

// POST /api/loans/:loan_id/return - Kembalikan buku
router.post('/:loan_id/return', LoanController.returnBook);

// DELETE /api/loans/:id - Hapus peminjaman
router.delete('/:id', LoanController.deleteLoan);

export default router;
