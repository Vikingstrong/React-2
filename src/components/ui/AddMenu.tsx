import { Button, FormControl, MenuItem, Select, TextField } from "@mui/material";
import CustomDialog from "./CustomDialog";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { addTask } from "../../slices/todoSlice";


export default function AddMenu({state, changeState}) {
    const dispatch = useDispatch()
    
    const [name, setName] = useState('');
    const [description, setDescription] = useState('')
    const [file, setFile] = useState(null)

    function addNewTask(){
        
        const formData = new FormData()
        formData.append('name', name);
        formData.append('description', description)
       
        if(file){
            formData.append('images', file)
        }

        dispatch(addTask(formData))
        changeState(false)
        setName('');
        setDescription('');
        setFile(null);
    }

  return (
    <CustomDialog isOpen={state} title='Add Menu'>
        <form className="flex flex-col gap-5" onSubmit={(e) => {
            e.preventDefault()
            addNewTask()
        }}>
            <TextField value={name} onChange={(e) => setName(e.target.value)} sx={{width: 250}} placeholder="Name"/>
            <TextField value={description} onChange={(e) => setDescription(e.target.value)} sx={{width: 250}} placeholder="Desription"/>
            <input onChange={(e) => setFile(e.target.files[0])} type="file" className="px-2 py-3 border border-gray-300 w-62 rounded-sm"/>
            <div className="flex justify-center gap-5 w-full">
                <Button onClick={() => changeState(false)} variant="contained" color="error">Exit</Button>
                <Button type="submit" variant="contained" color="success">Send</Button>
            </div>
        </form>
    </CustomDialog>
  )
}
