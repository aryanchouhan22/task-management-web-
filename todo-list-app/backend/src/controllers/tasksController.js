class TasksController {
    constructor(TaskModel) {
        this.TaskModel = TaskModel;
    }

    async addTask(req, res) {
        try {
            const { title, description } = req.body;
            const newTask = new this.TaskModel({ title, description, completed: false });
            await newTask.save();
            res.status(201).json(newTask);
        } catch (error) {
            res.status(500).json({ message: 'Error adding task', error });
        }
    }

    async getTasks(req, res) {
        try {
            const tasks = await this.TaskModel.find();
            res.status(200).json(tasks);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching tasks', error });
        }
    }

    async deleteTask(req, res) {
        try {
            const { id } = req.params;
            await this.TaskModel.findByIdAndDelete(id);
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting task', error });
        }
    }
}

export default TasksController;