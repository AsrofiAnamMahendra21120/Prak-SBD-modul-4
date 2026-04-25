import express from 'express';
import { MemberController } from '../controllers/memberController.js';

const router = express.Router();

// GET /api/members - Dapatkan semua members
router.get('/', MemberController.getAllMembers);

// GET /api/members/:id - Dapatkan member berdasarkan ID
router.get('/:id', MemberController.getMemberById);

// POST /api/members - Daftarkan member baru
router.post('/', MemberController.registerMember);

// PUT /api/members/:id - Update member
router.put('/:id', MemberController.updateMember);

// DELETE /api/members/:id - Hapus member
router.delete('/:id', MemberController.deleteMember);

export default router;