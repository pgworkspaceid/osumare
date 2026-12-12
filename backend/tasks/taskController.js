import tasks from "./taskModel.js";

let nextId = tasks.length + 1;

export function getTask(req, res){
    if(tasks.length < 1)
        return res.status(200).json({message: "No tasks!", data:[]});

    res.status(200).json({message:"Tasks found successfully!", data: tasks});

}

export function getTaskById(req, res){

    const id = req.params.id;
    const task = tasks.find((item) => item.id == id);

    if(!task)
        return res.status(404).json({message: "No such task!"});

    res.status(200).json({message: "Task found successfully!", data: task});
    
}

export function addTask(req, res){

    if(req.body.title == null || typeof(req.body.title) !== "string" || req.body.title.trim() === "" ||
        req.body.description == null || typeof(req.body.description) !== "string" || req.body.description.trim() === ""){
        return res.status(400).json({message: "Invalid request!"})
    }

    const data = {id:nextId++, ...req.body, status:false, createdAt: new Date()};
    tasks.push(data);

    res.status(201).json({message: "Task added successfully!", task:data});
}

export function updateTask(req, res){

    const id = Number(req.params.id);
    const newTask = req.body;

    const oldTaskId = tasks.findIndex(item => item.id == id);
    if(oldTaskId === -1) return res.status(404).json({message: "No such task!"});

    tasks[oldTaskId] = {id, ...tasks[oldTaskId], ...newTask};
    res.status(200).json({message: "Task updated successfully", data:tasks[oldTaskId]});

}

export function deleteTask(req, res){

    const id = req.params.id;
    const taskId = tasks.findIndex(item => item.id == id);
    if(taskId === -1) return res.status(404).json({message:"No such task!"});

    const task = tasks[taskId];
    tasks.splice(taskId, 1);
    
    res.status(200).json({message: "Task deleted successfully", data: task});

}