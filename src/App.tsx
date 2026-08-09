import { useEffect, useState } from "react";
import { useTodo } from "./config/todoDada"
import CastomDialog from "./components/ui/CastomDialog";
import { Button, Input } from "@mui/material";


export default function App(){

  const {dataTodo, getTodo, deleteTodo, editTodo} = useTodo();

  useEffect(() => {
    getTodo();
  }, [])

  const [editForm, setEditForm] = useState({
    name: '',
    phoneNumber: '',
    id: null
  })

  const [openEdit, setOpenEdit] = useState(false);
  

  return (
    <>
    {
      dataTodo.map((el) => (
        <div key={el.id} className="flex justify-center items-center flex-col gap-1 py-5">
          <h1 className="text-2xl font-bold">{el.name}</h1>
          <p className="text-lg">{el.phoneNumber}</p>
          <button onClick={() => deleteTodo(el.id)} className="bg-red-500 font-semibold rounded-lg py-2 px-4 text-white cursor-pointer">Delete</button>
          <button onClick={() => {
            setOpenEdit(true);
            setEditForm({
              id: el.id,
              name: el.name,
              phoneNumber: el.phoneNumber
            });
            }} className="bg-orange-400 font-semibold rounded-lg py-2 px-6 text-white cursor-pointer">Edit</button>
        </div>
      ))
    }

    <CastomDialog opened={openEdit} title="Edit Menu">
      <div className="flex flex-col gap-5">
        <Input value={editForm.name}  onChange={(e) => setEditForm({...editForm, name: e.target.value})} placeholder="Name"/>
        <Input value={editForm.phoneNumber} onChange={(e) => setEditForm({...editForm, phoneNumber: e.target.value})} placeholder="PhoneNumber"/>      
        <Button onClick={() => {editTodo(editForm);
        setOpenEdit(false)
        }} variant="contained" color="success">Save</Button>
      </div>
    </CastomDialog>
    </>
  )
}