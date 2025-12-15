import React,{useState, useEffect} from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './css/Todo.css';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import axios from 'axios'

const TodoList = () => {
    const [todo, setTodo]=useState('')
    const [status, setStatus]=useState(false)
    const [todoArray, setTodoArray] = useState([]);

    useEffect(() => {
        getTodo();
    }, [])
    console.log(todoArray)

    const postTodo = async () => {
        try{
            await axios.post("http://localhost:5000/csbs/addtodo", {todo});
            setTodo('')
            setStatus(true)
            getTodo()
            setTimeout(()=> setStatus(false), 3000);
        }
        catch(err){
            console.error(err);
        }
        
    }
    //read get
    const getTodo = async()=> {
        await axios.get('http://localhost:5000/csbs/gettodo')
            .then((response)=>{
                setTodoArray(response.data)
            })
            .catch((err)=> {
                console.error(err);
            })
        
    }
    return (
        
        <div className='todolist'>
            <Typography variant="h1" gutterBottom>
                Todo
            </Typography>
            <Box sx={{width:900, maxWidth: '100%'}} className="box">
            <TextField fullWidth label = "fullWidth" id="fullWidth" value={todo} onChange={(e)=>setTodo(e.target.value)}/>
            <Button variant="contained" className='button' onClick={postTodo}>Add Todo</Button>
            </Box>
            {
                status && (
                    <div style={{
                        position: "fixed",
                        top:"20px",
                        right:"20px",
                        zIndex:"9999",
                    }}>
                <Alert icon={<CheckIcon fontSize="inherit" />}
                severity="success">
                Todo has been Posted
                </Alert>
                </div>
                )
            }
            <div>
                <ul className='list-item'>
                    {
                        todoArray.map((res)=>(
                            <li key={res._id}><h3>{res.todo}</h3></li>
                        ))
                    }
                </ul>
            </div>

            </div>
    )
}

export default TodoList