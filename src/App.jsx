import { useEffect, useState } from 'react';
import { v4 as uuid } from 'uuid';
import './App.css';

import { TextField, Button, Checkbox, Typography, Card, CardContent, IconButton, Box, Stack } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

function App() {

  const [todo, setTodo] = useState('');
  const [todoList, setTodoList] = useState([]);

  useEffect(() => {
    console.log(todoList);
  }, [todoList]);


  function handleTodo(e) {
    setTodo(e.target.value);
  }

  function handleSubmit() {
    const newList = [...todoList, { id: uuid(), todo: todo, isCompleted: false }]
    setTodoList(newList);
    setTodo('');
  }

  function handleDelete(id) {
    // deletes the wish
    const newList = todoList.filter((todo) => todo.id !== id);
    setTodoList(newList);
  }

  function handleCheckChange(id) {
    const updatedTodoList = todoList.map((todo) => todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo);
    setTodoList(updatedTodoList);
  }


  return (
    <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', bgcolor: '#f5f5f5', minHeight: '100vh', }}>

      <Typography variant='h4' gutterBottom sx={{ fontWeight: 'bold' }}>Wish List App</Typography>

      <Stack direction="row" spacing={2} sx={{ mb: 3, width: '60%' }}>
        <TextField
          fullWidth
          label="Add your wishlist..."
          variant="outlined"
          value={todo}
          onChange={handleTodo}
        />
        <Button
          variant="contained"
          color="primary"
          endIcon={<AddIcon />}
          onClick={handleSubmit}
        >
          Add
        </Button>
      </Stack>

      <Stack spacing={2} sx={{ width: '60%' }}>
        {todoList.map((todo) => (
          <Card
            key={todo.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              bgcolor: '#fff',
              boxShadow: 2,
            }}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
              <Checkbox
                checked={todo.isCompleted}
                onChange={() => handleCheckChange(todo.id)}
              />
              <Typography
                variant="body1"
                sx={{ textDecoration: todo.isCompleted ? 'line-through' : 'none',  flexGrow: 1, }} >
                {todo.todo}
              </Typography>
              <IconButton color="error" onClick={() => handleDelete(todo.id)}>
                <DeleteIcon />
              </IconButton>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  )
}

export default App
