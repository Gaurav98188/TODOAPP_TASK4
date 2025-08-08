const Todo = require('../models/Todo');

exports.getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find({ user: req.user.id });
    res.json(todos);
  } catch (err) { next(err); }
};

exports.createTodo = async (req, res, next) => {
  try {
    const todo = await Todo.create({ ...req.body, user: req.user.id });
    res.status(201).json(todo);
  } catch (err) { next(err); }
};

exports.updateTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    res.json(todo);
  } catch (err) { next(err); }
};

exports.deleteTodo = async (req, res, next) => {
  try {
    await Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

exports.rateTodo = async (req, res, next) => {
  try {
    const { rating } = req.body;
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { rating },
      { new: true }
    );
    res.json(todo);
  } catch (err) { next(err); }
};

// Aggregation: Average rating and count per user
exports.getStats = async (req, res, next) => {
  try {
    const stats = await Todo.aggregate([
      { $match: { user: req.user.id, rating: { $ne: null } } },
      { $group: { _id: "$user", avgRating: { $avg: "$rating" }, count: { $sum: 1 } } }
    ]);
    res.json(stats);
  } catch (err) { next(err); }
};
