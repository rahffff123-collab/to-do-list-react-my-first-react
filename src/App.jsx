import TodoList from '../components/TodoList';
import './App.css'
import { TodoContext } from '../contexts/todosContext';
import {v4 as uuidv4} from "uuid";
import { ThemeProvider,createTheme } from '@mui/material/styles';
import { useState } from 'react';

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette:{primary:{
    main:"#9575cd"
  }},

});
const initalTodos=[
  {
    id:uuidv4(),
   title:"قراءة كتاب",
   details:"صفحتين فقط",
   isCompleted:false,
  },
   {
    id:uuidv4(),
   title:"قراءة كتاب",
   details:"صفحتين فقط",
   isCompleted:false,
  },
   {
    id:uuidv4(),
   title:"قراءة كتاب",
   details:"صفحتين فقط",
   isCompleted:false,
  },
]

function App() {
  const [todos,setTodos]=useState(initalTodos);
  return (
<ThemeProvider theme={theme}>
    <div style={{display:"flex",justifyContent:"center"
    ,alignItems:"center",height:"100vh"
    ,background:"#191b1f",direction:"rtl"}}>
      <TodoContext.Provider value={{todos:todos ,setTodos:setTodos}}>
<TodoList/>
</TodoContext.Provider>
     </div>
     </ThemeProvider>
  );
}

export default App
