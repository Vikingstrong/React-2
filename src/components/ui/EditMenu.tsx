import { Button, TextField } from "@mui/material";
import CustomDialog from "./CustomDialog";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { editTask } from "../../slices/todoSlice";




export default function EditMenu({state, change, selectedTask}) {

    const dispatch = useDispatch()

    const [newTask, setNewTask] = useState({
        name: '',
        description: '',
        id: 0
    })

    useEffect(() => {
        setNewTask({
            name: selectedTask.name,
            description: selectedTask.description,
            id: selectedTask.id
        })
    },[selectedTask])

    function send(){
        dispatch(editTask(newTask))
        change(false)
    }

  return (
    <CustomDialog title="Edit Menu" isOpen={state}>
        <form className="flex flex-col gap-5" onSubmit={(e) =>{
            e.preventDefault()
            send()
        }}>
            <TextField onChange={(e) => setNewTask({...newTask, name: e.target.value})} value={newTask.name} sx={{width: 350}} placeholder="name"/>
            <TextField onChange={(e) => setNewTask({...newTask, description: e.target.value})} value={newTask.description} sx={{width: 350}} placeholder="description"/>
            <Button onClick={() => change(false)} variant="contained" color="error">Exit</Button>
            <Button type="submit" variant="contained" color="success">Save</Button>
        </form>
    </CustomDialog>
  )
}
