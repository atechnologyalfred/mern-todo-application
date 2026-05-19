import Todo from "../model/model.js"

//documentation function
export const docs = (req, res) => {
    res.send('hello world')
    console.log("docs page loaded")
}

//post request function
export const addTodo = async (req, res) => {
    const { title, description, completed } = req.body;
    try {
        const todo = await Todo.create({ title, description, completed });
        res.status(201).json({ message: 'Created successfully', todo })
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server error' });
    }
}

//get request function
export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        if (!todos) {
            return res.status(400).json({ message: 'todo not found please create one' })
        }
        res.status(200).json({ message: 'Todos fetched successfully', todo: todos });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// get one request function
export const getTodo = async (req, res) => {
    const id = req.params.id
    try {
        const todo = await Todo.findById(id)
        if (!todo) {
            return res.status(400).json({ message: 'todo not found' })
        }
        res.status(200).json({ message: 'Todos fetched successfully', todo: todo });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

// delete request function
export const deleteTodo = async (req, res) => {
    const id = req.params.id
    try {
        const todo = await Todo.findByIdAndDelete(id);
        if (!todo) {
            return res.status(400).json({ message: 'todo not found' })
        }
        res.status(200).json({ message: 'Todos deleted successfully successfully', todo: todo });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}

//edit request function
export const updateTodo = async (req, res) => {
    const id = req.params.id
    const { title, description, completed } = req.body;
    try {
        const todo = await Todo.findByIdAndUpdate(id, {title, description, completed});

        if (!todo) {
            return res.status(400).json({ message: 'todo not found' })
        }
        res.status(200).json({ message: 'Todos updated successfully', todo: todo });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Internal Server Error' });
    }
}