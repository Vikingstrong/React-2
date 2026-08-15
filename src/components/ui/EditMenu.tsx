import { Button, TextField } from "@mui/material"
import CustomDialog from "./CustomDialog"
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { editTask } from "../../slices/todoSlice"


export default function EditMenu({state, changeState, selectedTask}) {
    
    const dispatch = useDispatch()

    const [editedTask, setEditedTask] = useState({})

    function sendEdit(){
        dispatch(editTask(editedTask))
        changeState(false)
    }

    useEffect(() =>{
        setEditedTask({
            id: selectedTask.id,
            name: selectedTask.name,
            description: selectedTask.description,
            status: selectedTask.status
        })
    }, [selectedTask])

  return (
    <CustomDialog isOpen={state} title='Edit Menu'>
        <form className="flex flex-col gap-5" onSubmit={(e) => {
            e.preventDefault()
            sendEdit()
        }}>
            <TextField required onChange={(e) => setEditedTask({...editedTask, name:e.target.value})} value={editedTask.name} sx={{width: 250}} placeholder="Name"/>
            <TextField onChange={(e) => setEditedTask({...editedTask, description:e.target.value})} value={editedTask.description} sx={{width: 250}} placeholder="Desription"/>
            <div className="flex justify-center gap-5 w-full">
                <Button onClick={() => changeState(false)} variant="contained" color="error">Exit</Button>
                <Button type="submit" variant="contained" color="success">Send</Button>
            </div>
        </form>
    </CustomDialog>
  )
}
