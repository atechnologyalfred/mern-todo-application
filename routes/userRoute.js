import express from 'express';
const router = express.Router();
import { docs, addTodo, getTodos, getTodo, deleteTodo, updateTodo } from '../controller/userController.js'

router.get('/docs', docs);
router.post('/create-todo', addTodo);
router.get('/get-todo', getTodos);
router.get('/get-todo/:id', getTodo);
router.delete('/delete-todo/:id', deleteTodo);
router.patch('/update-todo/:id', updateTodo);

export default router;