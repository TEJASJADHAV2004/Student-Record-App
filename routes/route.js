import express from 'express';
import { home, get_student, save_student, update_student, delete_student, search_student } from '../controllers/home.js'

const router = express.Router();

router.get('/students', home)
router.get('/students/search', search_student)
router.get('/students/:id', get_student)
router.post('/students', save_student)
router.put('/students/:id', update_student)
router.delete('/students/:id', delete_student)

export default router;