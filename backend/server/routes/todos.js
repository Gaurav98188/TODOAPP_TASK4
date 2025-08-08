const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  rateTodo,
  getStats
} = require('../controllers/todoController');

router.get('/', auth, getTodos);
router.post('/', auth, createTodo);
router.put('/:id', auth, updateTodo);
router.delete('/:id', auth, deleteTodo);
router.post('/:id/rate', auth, rateTodo);
router.get('/stats', auth, getStats);

module.exports = router;
