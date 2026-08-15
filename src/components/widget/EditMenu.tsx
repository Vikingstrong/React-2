import { Button, TextField } from "@mui/material"
import CustomDialog from "../ui/CustomDialog"
import { useDispatch } from "react-redux"
import { useState } from "react"
import { editTask } from "../../slices/todoSlice"



export default function EditMenu({opened, change, editedTask, key}) {
    const dispatch = useDispatch()

    const [editTaskObj, setEditTaskObj] = useState({
        id: editedTask.id,
        name: editedTask.name,
        description: editedTask.description
    })

    return (
        <CustomDialog isOpen={opened} title="Edit Menu">
          <form onSubmit={(e) => {
              e.preventDefault()
              dispatch(editTask(editTaskObj))
              change(false)
            }} className='flex flex-col gap-5 items-center'>
            <TextField onChange={(e) => setEditTaskObj({...editTaskObj, name: e.target.value})} value={editTaskObj.name} required placeholder="Name"/>
            <TextField onChange={(e) => setEditTaskObj({...editTaskObj, description: e.target.value})} value={editTaskObj.description} required placeholder="Description"/>
            <div className="flex gap-5">
                <Button onClick={() => change(false)} variant="contained" color="error">Exit</Button>
                <Button type="submit" variant="contained" color="success">Send</Button>
            </div>
          </form>
        </CustomDialog>  
    )
}


