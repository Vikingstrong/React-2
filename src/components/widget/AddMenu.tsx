import { Button, TextField } from "@mui/material";
import CustomDialog from "../ui/CustomDialog";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { addTask } from "../../slices/todoSlice";



export default function AddMenu({opened, change}) {
    const dispatch = useDispatch();

    const [newTask, setNewTask] = useState({
        id: Date.now(),
        name: '',
        description: ''
    })
    function addNewTask(){
        dispatch(addTask(newTask));
        setNewTask({
            id: Date.now(),
            name: '',
            description: ''
        })
        change(false)
    }

    return (
      <CustomDialog isOpen={opened} title="Add Menu">
        <form onSubmit={(e) => {
            e.preventDefault()
            addNewTask()
        }} className='flex flex-col gap-5 items-center'>
          <TextField required onChange={(e) => setNewTask({...newTask, name: e.target.value})} value={newTask.name} placeholder="Name"/>
          <TextField required onChange={(e) => setNewTask({...newTask, description: e.target.value})} value={newTask.description} placeholder="Description"/>
          <div className="flex gap-5">
              <Button onClick={() => change(false)} variant="contained" color="error">Exit</Button>
              <Button type="submit" variant="contained" color="success">Send</Button>
          </div>
        </form>
      </CustomDialog>
    )
}
