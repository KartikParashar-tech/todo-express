const express = require('express')
const app = express()
const port = 3000
app.use(express.json())

const todo=[];

app.get('/', (req, res) => {
  res.send('Hello World from todo')
});

app.get('/list-todo', (req, res) => {
  res.send(todo);
});

app.post('/add-todo', (req, res) => {
  const todoItem = req.body;
  if(!todoItem.id || !todoItem.todo){
    res.send("Required fieds are missing");
    return;
  }
  todo.push(todoItem)
  res.send("todo item added");
});


app.put('/update-todo', (req, res) => {
  const todoItem = req.body;
  if(!todoItem.id || !todoItem.updatedTodo){
    res.send("Required fieds are missing");
    return;
  }
  todo.map((data)=>{
    if(data.id===todoItem.id){
        data.todo = todoItem.updatedTodo
    }

  })
  res.send("todo updated successfully");
});


app.delete('/delete-todo', (req, res) => {
  const deleteItemId = req.query.id;
  if(!deleteItemId){
    res.send("Required fieds are missing");
    return;
  }
 const [todoItem]=todo.filter(data=> data.id === deleteItemId)
 const todoItemIdx =todo.indexOf(todoItem)
 todo.splice(todoItemIdx,1)
 res.send("Todo deleted successfully")
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
