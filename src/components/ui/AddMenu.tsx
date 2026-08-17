import { Button, TextField } from "@mui/material";
import CustomDialog from "./CustomDialog";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../../slices/todoSlice";



export default function AddMenu({state, change}) {

    const dispatch = useDispatch()

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [file, setFile] = useState(null)

    function clear(){
        setName('');
        setDescription('')
        setFile(null)
    }

    function send(){
        const formData = new FormData();
        formData.append('name', name)
        formData.append('description', description)
        if(file){
            formData.append('images', file)
        }

        dispatch(addTask(formData))
        clear()
        change(false)
    }

  return (
    <CustomDialog title='Add Menu' isOpen={state}>
        <form className="flex flex-col gap-5" onSubmit={(e) => {
            e.preventDefault();
            send()
        }}>
            <TextField onChange={(e) => setName(e.target.value)} value={name} placeholder="Name"/>
            <TextField onChange={(e) => setDescription(e.target.value)} value={description} placeholder="Description"/>
            <input onChange={(e) => setFile(e.target.files[0])}  className="py-2 px-4 border border-gray-400 rounded-sm" type="file"/>
            <Button onClick={() => {
                clear()
                change(false)
            }} variant="contained" color="error">Exit</Button>
            <Button type="submit" variant="contained" color="success">Send</Button>
        </form>
    </CustomDialog>
  )
}
