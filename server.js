const express = require("express")
const swaggerUI = require("swagger-ui-express");
const fs = require("fs")
const app = express();
const db = require("./database");
app.use(express.json())

const swaggerDocument = JSON.parse(fs.readFileSync("./openapi.json", "utf8"));

app.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerDocument));



app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

app.get("/tasks", (req, res) => {
    const tasks = db.prepare("select * from tasks").all();
    res.json(tasks);
});

app.get("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = db.prepare("select * from tasks where id = ?").get(id);
    if(!task){
        return res.status(404).json({
            error : `Task ${id} not found`
        })
    }

    res.json(task);
});

app.post("/tasks",(req,res)=>{
    const { title } = req.body
    if(!title || title.trim()===""){
        return res.status(400).json({
            error : "Title is Blank"
        })
    }


    const insert = db.prepare("insert into tasks (title,done) values (?,?)");
    const result = insert.run(title,0);
    //.run returns an object {changes,lastInsertRowid}

    const newTask = db.prepare("select * from tasks where id = ?").get(result.lastInsertRowid);
    res.status(201).json(newTask);
})

app.put("/tasks/:id",(req,res)=>{
   const id = parseInt(req.params.id);
   const task = db.prepare("select * from tasks where id = ?").get(id);
   if(!task){
    return res.status(404).json({error : `Task ${id} not found`})
   }
   const {title,done} = req.body;
   if(title!==undefined && title.trim()===""){
        return res.status(400).json({error : "Empty Title"})
   }
    
    // task.title=title
    db.prepare("update tasks set title = ? , done = ? where id = ?").run(title ?? task.title,done ?? task.done,id);
    const updatedTask = db.prepare("select * from tasks where id = ?").get(id);
    res.json(updatedTask);
    
})


app.delete("/tasks/:id",(req,res)=>{
    const id = parseInt(req.params.id);
    const task = db.prepare("select * from tasks where id = ?").get(id);
    if(!task){
        return res.status(404).json({
            error : `Task ${id} not found`
        })
    }
   const deleteTask = db.prepare("delete from tasks where id = ?").run(id);
   res.status(204).send();

})

app.listen(5000,()=>{
    console.log("server Running");
    
})