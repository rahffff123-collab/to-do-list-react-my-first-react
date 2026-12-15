//import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
//import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import {v4 as uuidv4} from "uuid";

//compnents
import Todo from './Todo';

//OTHERS
import { TodoContext } from '../contexts/todosContext';

import { useContext,useState,useEffect } from 'react';



export default function TodoList() {
  
const {todos,setTodos}=useContext(TodoContext);
  const [titleInput,setTitleInput]=useState("");
 const [displayedTodosType, setDisplayedTodosType] = useState("all");

  // filteration arrays
  const completedTodos = todos.filter((t) => {
    return t.isCompleted;
  });

  const notCompletedTodos = todos.filter((t) => {
    return !t.isCompleted;
  });

let todosToBeRendered;

if (displayedTodosType == "completed") {
  todosToBeRendered = completedTodos;
} else if (displayedTodosType == "non-completed") {
  todosToBeRendered = notCompletedTodos;
} else {
  todosToBeRendered = todos;
}

  const todosJsx = todosToBeRendered.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });
useEffect(()=>{
  const storageTodos =JSON.parse(localStorage.getItem("todos"));
 if (storageTodos) {
    setTodos(storageTodos);
  }
}, []);

  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }

function handleAddClick()
{
 const newTodo={
  id:uuidv4(),
  title:titleInput,
  details:"",
isCompleted:false,
 };
 const updatedTodos=[...todos, newTodo]
   setTodos(updatedTodos);
   localStorage.setItem("todos",JSON.stringify(updatedTodos));
  setTitleInput("");
}

  return (
    
      <Container maxWidth="sm">
        <Card sx={{ minWidth: 275 }} style={{
          maxHeight:"80vh", overflow:"scroll"
        }}>
      <CardContent>
        <Typography variant="h2" style={{ fontWeight: "bold" }}>
            مهامي
        </Typography>
        <Divider/>
        {/*FILTER BUTTONS */}
         <ToggleButtonGroup
         style={{direction:"ltr", marginTop:"30px"}}
      value={displayedTodosType}
      exclusive
     onChange={changeDisplayedType}
      aria-label="text alignment"
      color="primary"
    >
      <ToggleButton value="non-completed" >
       غير منجز
      </ToggleButton>
      <ToggleButton value="completed" >
       المنجز
      </ToggleButton>
        <ToggleButton value="all">
       الكل
      </ToggleButton>
    </ToggleButtonGroup>
        {/*===FILTER BUTTONS=== */}

{/*All ToDos */}
{todosJsx}
{/*===All ToDos=== */}

{/*Input + Add Button */}
<Grid container style={{marginTop:"20px"}} spacing={2}>
  <Grid 
  size={8}
  display="flex"
  justifyContent="space-around"
  alignItems="center">
<TextField 
style={{width:"100%"}}
id="outlined-basic"
label="عنوان المهمة"
variant="outlined"
value={titleInput}
onChange={(e)=>{
  setTitleInput(e.target.value)
}}/>
  </Grid>

   <Grid 
  size={4}
  display="flex"
  justfyContent="space-around"
  alignItems="center">
<Button
style={{width:"100%",height:"100%"}}
variant="contained"
onClick={()=> {
handleAddClick();
}}
disabled={titleInput.length==0}>
  اضافة
</Button>
  </Grid>
</Grid>
{/*=== Input + Add Button ===*/}

      </CardContent>
     
    </Card>
      </Container>
   
  );
}
