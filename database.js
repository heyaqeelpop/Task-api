const Database = require("better-sqlite3");

const db = new Database("tasks.db");


db.exec(`
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    title TEXT,
    done INTEGER
)
`);

const count = db.prepare("SELECT COUNT(*) as count FROM tasks").get();
if(count.count==0){
const insert = db.prepare("insert into tasks (title,done) values (?,?)");
insert.run("Go Jogging",0);
insert.run("Complete React Study",0);
insert.run("Complete backend Series",0); 
}
   



const allTasks = db.prepare("select * from tasks").all();
console.log(allTasks);




module.exports = db;