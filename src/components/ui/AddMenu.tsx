import { Button, FormControl, MenuItem, Select, TextField } from "@mui/material";
import CustomDialog from "./CustomDialog";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { addTask } from "../../slices/todoSlice";


export default function AddMenu({state, changeState}) {
    const dispatch = useDispatch()

    const [newTask, setNewTask] = useState({
        id: 0,
        name: '',
        description: '',
        status: false
    })

    function addNewTask(){
        setNewTask({
            ...newTask,
            id: Date.now()
        })
        dispatch(addTask(newTask))
        changeState(false)
        setNewTask({
            id: 0,
            name: '',
            description: '',
            status: false
        })
    }

  return (
    <CustomDialog isOpen={state} title='Add Menu'>
        <form className="flex flex-col gap-5" onSubmit={(e) => {
            e.preventDefault()
            addNewTask()
        }}>
            <TextField required onChange={(e) => setNewTask({...newTask, name: e.target.value})} value={newTask.name} sx={{width: 250}} placeholder="Name"/>
            <TextField onChange={(e) => setNewTask({...newTask, description: e.target.value})} value={newTask.description} sx={{width: 250}} placeholder="Desription"/>
            <div className="flex justify-between items-center px-2 py-3 border border-gray-400 rounded-sm">
                <p>Complited: </p>
                <input className="w-4 h-4 accent-green-500" onChange={() => setNewTask({...newTask, status: !newTask.status})} checked={newTask.status} type="checkbox"/>
            </div>
            <div className="flex justify-center gap-5 w-full">
                <Button onClick={() => changeState(false)} variant="contained" color="error">Exit</Button>
                <Button type="submit" variant="contained" color="success">Send</Button>
            </div>
        </form>
    </CustomDialog>
  )
}
