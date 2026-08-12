import { useDispatch, useSelector } from "react-redux"
import { addTaskRedux, deleteTaskRedux, todoSlice, type initalType } from "../todo/todoSlice"
import { useZusTodo } from "../todo/todoZus"

import {Button, TextField} from "@mui/material"
import CustomDialog from "../components/ui/CustomDialog"
import { useState } from "react"

export default function Home(){
  
  const todoRedux = useSelector((state) => state.todoRedux)
  const todoZus = useZusTodo((state) => state.todo);
  console.log(todoZus);
  console.log(todoRedux);

  const dispacth = useDispatch();


  const changeStatus = useZusTodo((state) => state.changeStatus)
  const deleteTaskZus = useZusTodo((state) => state.deleteTaskZus)
  const addTaskZus = useZusTodo((state) => state.addTaskZus)


  const [openAddMenu, setOpenAddMenu] = useState(false);
  const [addNewTaskRedux, setAddNewTaskRedux] = useState({
    id: crypto.randomUUID(),
    name: '',
    job: ''
  })
  const [addNewTaskZus, setAddNewTaskZus] = useState({
    description: "",
    email: "",
    status: false,
    psevdoId: crypto.randomUUID()
  })
  
  const [openEditMenu, setOpenEditMenu] = useState(false)

  const [editDataTaskRedux, setEditDataTaskRedux] = useState({
    id: '',
    name: '',
    job: ''
  })
  const [editDataTaskZus, setEditDataTaskZus] = useState({
    description: "",
    email: "",
    status: false,
    psevdoId: ''
  })

    return(
        <>
          <section className="flex flex-col gap-10 items-center justify-center py-20">
            <Button onClick={() => setOpenAddMenu(true)} variant="contained" color="success">ADD NEW TASK</Button>
            <div className="flex flex-col gap-5">
              {
                
                todoRedux.map((el:initalType, ind:number) => (
                  todoZus.length ? 
                  <div className="flex flex-col items-center text-center gap-3 w-120 bg-white p-5 rounded-lg text-black" key={el.id}>
                    <h1 className="text-4xl font-bold">{el.name}</h1>
                    <p className="text-lg">{todoZus[ind].description ? todoZus[ind].description : 'Not Have Description'}</p>
                    <p className="text-xl font-semibold self-start">Email: {todoZus[ind].email ? todoZus[ind].email : "Not Have Email"}</p>
                    <p className="text-xl font-semibold self-start">Job: {el.job}</p>
                    <div className="flex justify-between w-full">
                      <p className={`text-xl font-semibold ${todoZus[ind].status ? "text-green-500" : "text-red-500"}`}>{todoZus[ind].status ? "Complited" : "Dont Complited"}</p>
                      <input onChange={() => changeStatus(todoZus[ind].psevdoId)} checked={todoZus[ind].status} type="checkbox" />
                    </div>
                    <div className="flex gap-5 pt-5">
                      <Button onClick={() => {
                        setOpenEditMenu(true)
                        setEditDataTaskRedux({
                          id: el.id,
                          name: el.name,
                          job: el.job
                        })
                        setEditDataTaskZus({
                          description: todoZus[ind].description,
                          email: todoZus[ind].email,
                          status: todoZus[ind].status,
                          psevdoId: todoZus[ind].psevdoId
                        })
                      }} variant="contained" color="warning">Edit</Button>
                      <Button onClick={() => {
                        dispacth(deleteTaskRedux(el.id))
                        deleteTaskZus(todoZus[ind].psevdoId)
                        }} variant="contained" color="error">Delete</Button>
                    </div>
                  </div>
                  : ''
                ))
              }
            </div>
          </section> 

          <CustomDialog isOpen={openAddMenu} title="Add Menu">
              <TextField required onChange={(e) => setAddNewTaskRedux({...addNewTaskRedux, name: e.target.value})} value={addNewTaskRedux.name} sx={{width: 300}} placeholder="Name"/>
              <TextField required onChange={(e) => setAddNewTaskRedux({...addNewTaskRedux, job: e.target.value})} value={addNewTaskRedux.job} sx={{width: 300}} placeholder="Job"/>
              <TextField required onChange={(e) => setAddNewTaskZus({...addNewTaskZus, email: e.target.value}) } value={addNewTaskZus.email} sx={{width: 300}} placeholder="Email"/>
              <TextField required onChange={(e) => setAddNewTaskZus({...addNewTaskZus, description: e.target.value}) } value={addNewTaskZus.description} sx={{width: 300}} placeholder="Description"/>
              <div className="flex gap-5 justify-center">
                <Button onClick={() => setOpenAddMenu(false)} variant="contained" color="error">Exit</Button>
                <Button type="submit" onClick={() => {
                  dispacth(addTaskRedux(addNewTaskRedux));
                  addTaskZus(addNewTaskZus);
                  setOpenAddMenu(false);

                  setAddNewTaskRedux({
                    id: crypto.randomUUID(),
                    name: '',
                    job: ''
                  })
                  setAddNewTaskZus({
                    description: "",
                    email: "",
                    status: false,
                    psevdoId: crypto.randomUUID()
                  })
                }} variant="contained" color="success">Save</Button>
              </div>
          </CustomDialog>

          <CustomDialog isOpen={openEditMenu} title="Edit Menu">
              <TextField sx={{width: 350}} onChange={(e) => setEditDataTaskRedux({...editDataTaskRedux, name: e.target.value})} value={editDataTaskRedux.name} placeholder="Name"/>
              <TextField sx={{width: 350}} onChange={(e) => setEditDataTaskRedux({...editDataTaskRedux, job: e.target.value})} value={editDataTaskRedux.job} placeholder="Job"/>
              <TextField sx={{width: 350}} onChange={(e) => setEditDataTaskZus({...editDataTaskZus, email: e.target.value})} value={editDataTaskZus.email} placeholder="Email"/>
              <TextField sx={{width: 350}} onChange={(e) => setEditDataTaskZus({...editDataTaskZus, description: e.target.value})} value={editDataTaskZus.description} placeholder="Description"/>
              <div className="flex gap-5 justify-center w-full">
                <Button onClick={() => setOpenEditMenu(false)} variant="contained" color="error">Exit</Button>
                <Button variant="contained" color="success">Save</Button>
              </div>
          </CustomDialog>
        </>
    )
}