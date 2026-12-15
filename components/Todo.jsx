import Card from '@mui/material/Card';
//import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
//import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
//DAILOG IMPORT
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';


import { useContext,useState } from 'react';
import { TodoContext } from '../contexts/todosContext';

//Icons
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";



export default function Todo({todo})
{
  const [showUpdateDialog,setShowUpdateDialog]=useState(false);
  const [showDeleteDialog,setshowDeleteDailog]=useState(false);
  const [updatedTodo,setUpdateTodo]=useState({title:todo.title,details:todo.details});
  const {todos,setTodos}=useContext(TodoContext);

//EVENT HANDELERS
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos))
  }


  function handleDeleteClick(){
    setshowDeleteDailog(true);
  }
  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }

    function handleDeleteDialogClose(){
    setshowDeleteDailog(false);
  }

    function handleUpdateClose() {
    setShowUpdateDialog(false);
  }

  function handleDeleteConfirmClose(){
    const updatedTodos=todos.filter((t)=>{
    return t.id != todo.id;
    })
    setTodos(updatedTodos);
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }
  function handleUpdateConfirm()
  {
    const updatedTodos =todos.map((t)=>
    {
      if(t.id == todo.id){
        return {...t, title:updatedTodo.title, details:updatedTodo.details}
      }
      else{
        return t;
      }
    })
setTodos(updatedTodos);
setShowUpdateDialog(false);
    localStorage.setItem("todos", JSON.stringify(updatedTodos))
  }


//=====EVENT HANDELERS====

    return(
<>
      {/*Delete Dialog */}
      <Dialog
      style={{direction:"rtl"}}
      onClose={handleDeleteDialogClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل أنت متأكد من رغبتك في حذف المهمة؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
      لا يمكنك التراجع عن الحذف بعد إتمامه  
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button  onClick={handleDeleteDialogClose}>
          إغلاق
          </Button>
          <Button autoFocus onClick={handleDeleteConfirmClose} >  نعم، قم بالحذف</Button>
        </DialogActions>
      </Dialog>
      {/*===Delete Dialog ===*/}

      {/*UPDATE DIALOG */}
    <Dialog
      style={{direction:"rtl"}}
      onClose={handleUpdateClose}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
         تعديل المهمة
        </DialogTitle>
        <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              id="name"
              label="عنوان المهمة"
              fullWidth
              variant="standard"
              value={updatedTodo.title}
              onChange={(e)=>{
                setUpdateTodo({...updatedTodo,title:e.target.value})
              }}

            />
             <TextField
              autoFocus
              margin="dense"
              id="name"
              label="التفاصيل"
              fullWidth
              variant="standard"
               value={updatedTodo.details}
              onChange={(e)=>{
                setUpdateTodo({...updatedTodo,details:e.target.value})
              }}
            />
        </DialogContent>
        <DialogActions>
          <Button  onClick={handleUpdateClose}>
          إغلاق
          </Button>
          <Button autoFocus onClick={handleUpdateConfirm}>تاكيد</Button>
        </DialogActions>
      </Dialog>
      {/*===UPDATE DIALOG=== */}


         <Card  className="todoCard"sx={{ minWidth: 275 ,background:"#283593",color:"white",marginTop:5}}>
      <CardContent>
        <Grid container spacing={2}>
        <Grid size={8} >
       <Typography variant='h5'  sx={{textAlign:"right", textDecoration:todo.isCompleted? "line-through":"none"}}>
          {todo.title}
        </Typography>

         <Typography variant="h6" sx={{ textAlign: "right" }}>
              {todo.details}
          </Typography>
        </Grid>
        {/*Action Button */}
        <Grid  xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center">

{/*Check ICON BUTTON */}
        <IconButton onClick={()=>{
          handleCheckClick();
        }} 
        className="iconButton"
                aria-label="delete"
                style={{
                  color:todo.isCompleted?"white" : "#8bc34a",
                  background: todo.isCompleted?  "#8bc34a":"white",
                  border: todo.isCompleted? "solid white 3px":"solid #8bc34a 3px",
                }}>
          <CheckIcon />
</IconButton>
{/*===Check ICON BUTTON=== */}

            <IconButton
            onClick={handleUpdateClick}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 3px",
                }}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
{/*DELETE BUTTON */}
               <IconButton
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
     {/*==DELETE BUTTON== */}
        </Grid>
      </Grid>
       
      </CardContent>
     
    </Card>
</>
    );
}