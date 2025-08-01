const express = require('express');
const {open} = require('sqlite');
const sqlite3 = require('sqlite3');
const path = require('path');

const app = express();
const mydbpath = path.join(__dirname, 'goodreads.db');
let db = null;
//connection with sqlite DB :
const initializeDB = async () => {
    try{
        db = await open({
        filename : mydbpath,
        driver :sqlite3.Database
    })
    console.log("Database Connected Successfully");
    }
    catch(err){
        console.log("Database connection failed",err);
    }
}
initializeDB();
//API:1
app.get('/hello/',(req,res)=>{
    res.send("Hello World");
})

//API:create api to project table withh column project_id and project_name:
app.get('/create/',(req,res)=>{
    const query = `CREATE TABLE PROJECT(PROJECT_ID INT , PROJECT_NAME TEXT)`
    db.run(query);
    res.send("Table Created Successfully");
})


//API:2 to insert data into project table:
app.use(express.json());
app.post('/addProject/',(req,res)=>{
    const projectDetails = req.body;
    const {id,name} = projectDetails;
    const query = `INSERT INTO PROJECT(PROJECT_ID,PROJECT_NAME) VALUES(${id},'${name}')`;
    db.run(query);
    res.send("Project Added Successfully");
})

//API:3 to get all projects:
app.get('/projects/',async (req,res)=>{
    const query = `SELECT * FROM PROJECT`;
    const projects = await db.all(query);
    res.send(projects);
})

//API:4 To Delete a project by id:
app.delete('/remove/:id',async (req,res)=>{
    const {id} = req.params;
    const query = `DELETE FROM PROJECT WHERE PROJECT_ID = ${id}`;
    await db.run(query);
    res.send("Project Deleted Successfully");
})
// API:5 to get a project by id:
app.get('/projects/:id',async (req,res)=>{
    const {id} = req.params;
    const query = `select * from PROJECT where PROJECT_ID = ${id}`;
    const project = await db.get(query);
    res.send(project);
})

// API:6 to update a project by id:
app.put('/updateproject/:id',async (req,res)=>{
    const {id} = req.params;
    const projectDetails = req.body;
    const {name} = projectDetails;
    const query = `UPDATE PROJECT SET PROJECT_NAME = '${name}' WHERE PROJECT_ID = ${id}`;
    await db.run(query);
    res.send("Project Updated Successfully");
})

app.listen(3000,()=>{
    console.log("Server Started");
})