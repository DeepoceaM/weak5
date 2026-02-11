const express = require("express");
const app = express();
const port = 3001;

app.use(express.json());

let todos = [
    { "id": 1, "task": "ทำการบ้าน", "completed": false },
    { "id": 2, "task": "ออกกำลังกาย", "completed": true },

];

app.get("/todos", (req, res) => {
    res.json(todos);
});

app.get("/todos/completed", (req, res) => {
    let completedtodos = todos.filter((e) => e.completed === true);
    res.json(completedtodos);
})

app.get("/todos/search", (req, res) => {
  let keyword = req.query.query;

  let result = todos.filter(todo =>
    todo.task.includes(keyword)
  );

  if (result.length === 0) {
    res.json({ message: "ไม่พบงานที่ตรงกับคำค้นหา" });
  } else {
    res.json(result);
  }
});

app.get("/todos/:id", (req, res) => {
    let id = req.params.id;
    let findT = todos.findIndex((e) => e.id == id);
    if (findT == -1) res.send("ไม่พบบันทึกงานที่ระบุ");
    res.json(todos[findT]);
});

app.post("/todos", (req, res) => {
    let newTodo = {
        id: todos.length + 1, task: req.body.task, 
        completed: req.body.completed,
    };
    todos.push(newTodo);
    res.json(todos);
});

app.put("/todos/:id", (req, res) => {
    let id = req.params.id;
    let findT = todos.findIndex((e) => e.id == id);
    if (findT == -1) res.send("ไม่พบบันทึกงานที่ระบุ");
    todos[findT].task = req.body.task;
    res.json(todos[findT]);
});

app.put("/todos/:id/status", (req, res) => {
    let id = req.params.id;
    let findT = todos.findIndex((e) => e.id == id);
    if (findT == -1) res.send("ไม่พบบันทึกงานที่ระบุ");
    todos[findT].completed = req.body.completed;
    res.json(todos[findT]);
});


app.delete("/todos/:id", (req, res) => {
    let id = req.params.id;
    let findT = todos.findIndex((e) => e.id == id);
    if (findT == -1) res.send("ไม่พบบันทึกงานที่ระบุ");
    let deletedTodo = todos.splice(findT, 1,2);
    res.json({
    message: "ลบงานสำเร็จ"
  });
});

app.listen(port, () => {
    console.log("Server Starting on port", port);
})