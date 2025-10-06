import express, { Router } from "express";
import TodoModel from '../models/TodoModel.js';

const todoRouter = Router();
todoRouter.use(express.json());

todoRouter.get('/', async (req, res) => {
    const todos = await TodoModel.find({});
    if(!todos) {
        res.status(404).send('No todos found');
    }

    res.status(200).send(todos);
})

todoRouter.get('/todo/:id', async (req, res)=> {
    const {id} = req.params;

    const todo = await TodoModel.findOne({"_id": id});
    if(!todo) {
        res.status(404).send(`todo with id ${id} not found`)
    }

    res.status(200).send(todo);
})

todoRouter.post('/todo/create', async (req, res)=> {
    const {title, description} = req.body;

    const newTodo = {
        title,
        description,
        isCompleted: false
    }
    await TodoModel.create(newTodo);
    res.status(201).send(newTodo);
})


todoRouter.delete('/todo/:id', async (req, res)=> {
    const {id} = req.params;

    const todo  = await TodoModel.findOne({'_id': id});
    if(!todo) {
        res.status(404).send(`todo with id ${id} not found`)
    }

    await TodoModel.deleteOne({'_id': id});
    res.status(200).send(`todo with id ${id} deleted successfully`)
})

todoRouter.put('/todo/:id', async(req, res)=> {
    const {id} = req.params;
    const {title, description} = req.body;

    const todo = await TodoModel.findOne({'_id': id});

    if(!todo) {
        res.status(400).send(`todo with id ${id} not found`);
    }

    const updatedTodo = {
        title: title,
        description: description,
        isCompleted: todo.isCompleted
    }

    await TodoModel.updateOne({'_id': id},
        {$set:updatedTodo}
    );

    res.status(200).send(updatedTodo);
})


todoRouter.put('/todo/complete/:id', async (req, res) => {
    const {id} = req.params;
     
    const todo = await TodoModel.findByIdAndUpdate(
            {'_id': id},
            { 
                isCompleted: true,
            },
            { 
                new: true,
                runValidators: true 
            }
        );

    if(!todo) {
        res.status(400).send(`Todo with id ${id} not found`)
    }

    res.status(200).send(todo);
})

export default todoRouter;