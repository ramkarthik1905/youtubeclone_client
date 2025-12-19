import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import './css/Todo.css'
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import axios from 'axios'
import Threads from './Threads';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit'
const Todolist = () => {
    // const [loading, setLoading] = React.useState(false);
    // React.useEffect(() => {
    //     const timeout = setTimeout(() => {
    //         setLoading(false);
    //     }, 2000);
    //     return () => clearTimeout(timeout);
    // });


    const [todo, setTodo] = useState('')
    const [status, setStatus] = useState(false)

    const [todoArray, setTodoArray] = useState([]);///array

    const postTodo = async () => {         ////CREATE---POST
        try {
            await axios.post("http://localhost:5000/csbs/addtodo", { todo })
            // .then((response) => {
            //     console.log(response.data);
            // })
            // .catch(() => { })    //////////////promise handling
            setTodo('')
            setStatus(true)
            getTodo()
            setTimeout(() => setStatus(false), 3000);
        } catch (err) {
            console.error(err);
        }
    }
    useEffect(() => {
        getTodo()
    }, [])


    ////READ----GET

    const getTodo = async () => {
        await axios.get("http://localhost:5000/csbs/gettodo")
            .then((response) => {
                setTodoArray(response.data)
            })
            .catch((err) => {
                console.error(err);
            })
    }
    // console.log(todoArray)

    const deleteTodo = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/csbs/deletetodo/${id}`)
            getTodo()
        } catch (err) {
            console.log(err)
        }
    }

    const updateTodo = async (id, data) => {
        try {
            await axios.put(`http://localhost:5000/csbs/updatetodo/${id}`, { todo: data })
            getTodo()
        } catch (err) {
            console.error(err)
        }
    }

    const newTodo = (id, data) => {
        const newData = prompt("enter new Todo", data)
        if (newData.trim() == "") {
            newTodo(id, data)
            return;
        }
        updateTodo(id, newData)
    }

    return (
        <>
            <Threads
                amplitude={1}
                distance={0}
                enableMouseInteraction={true}
                className="back"
            />
            <div className='todolist flex flex-col items-center'>
                <div>
                    <h1 className='font-serif text-6xl text-black'>To do List</h1>
                </div>
                <div className='flex items-start justify-center gap-5 pt-10 pl-20'>
                    <Box sx={{ width: 500, maxWidth: '100%' }}>
                        <TextField
                            fullWidth label="fullWidth"
                            id="fullWidth"
                            value={todo}   //////////
                            onChange={(e) => setTodo(e.target.value)} //////////////
                        />
                    </Box>
                    <div>
                        {/* <Tooltip title="Click to see loading" onClick={postTodo}>
                        <IconButton onClick={() => setLoading(true)} loading={loading} className="border border-black px-4" sx={{ border: '5px solid black !important', borderRadius: 0, backgroundColor: 'grey', height: '60px', fontWeight: 'bold' }}>
                        Add To Do
                        </IconButton>
                        </Tooltip> */}
                        <button className='border-4 border-black h-15 w-25' onClick={postTodo}>
                            Add Todo
                        </button>
                        {
                            status && (
                                <div style={{
                                    position: "fixed",
                                    top: "20px",
                                    right: "20px",
                                    zIndex: "9999",
                                }}>
                                    <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
                                        Todo has bee stored.
                                    </Alert>
                                </div>
                            )
                        }
                    </div>
                </div>
                {/* {todo} */}
                <div>
                    <ul className='flex flex-row gap-10 width-500 flex-wrap pl-35 pt-15'>
                        {
                            todoArray.map((res) => (
                                <li key={res._id} className='flex justify-between h-50 items-center bg-amber-900 w-70 rounded-3xl'>
                                    <h1 style={{ color: "pink" }} className='pl-5'>{res.todo}</h1>
                                    <div className="flex">
                                        <IconButton aria-label="delete" size="large" onClick={() => deleteTodo(res._id)}>
                                            <DeleteIcon />
                                        </IconButton>
                                        <IconButton aria-label="delete" size="large" onClick={() => newTodo(res._id, res.todo)}>
                                            <EditIcon />
                                        </IconButton>
                                    </div>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Todolist