import express from 'express'
import {TodoCreate, TodoDelet, UpdateTodo} from '../controllers/TodoController.js'


const router =express.Router();

router.get("/create",TodoCreate);
router.put("/update/:id",UpdateTodo);
router.delete("/:id",TodoDelet)


export default router;