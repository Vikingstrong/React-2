import { Button } from "@mui/material"
import { changeStatus, deleteTask } from "../slices/todoSlice"
import type { RootState } from "../store/store"
import { useDispatch, useSelector } from "react-redux"
import AddMenu from "../components/ui/AddMenu"
import { useState } from "react"
import EditMenu from "../components/ui/EditMenu"


export default function Home(){

    const todos = useSelector((store:RootState) => store.todoMain)
    const dispatch = useDispatch()
    console.log(todos)

    const [openAddMenu, setOpenAddMenu] = useState(false)
    const [openEditMenu, setOpenEditMenu] = useState(false)
    const [selectedTask, setSelectedTask] = useState({id:0})

    return(
        <>
            <div className="flex flex-col gap-5 items-center py-20">
                <Button onClick={() => setOpenAddMenu(true)} variant="contained" color="success">ADD NEW TASK</Button>
                {
                    todos.map(el => (
                        <div key={el.id} className="flex flex-col w-150 rounded-xl gap-5 p-5 items-center bg-black text-white">
                            <h1 className="text-4xl font-bold">{el.name}</h1>
                            <p className="text-lg">{el.description}</p>
                            <div className="flex justify-between w-full items-center">
                                <p className={`${el.status ? 'text-green-500' : 'text-red-500'} text-lg font-semibold`}>{el.status ? "Complited" : "Not Complited"}</p>
                                <input onChange={() => dispatch(changeStatus(el.id))} checked={el.status} className="w-5 h-5 accent-green-500" type="checkbox"/>
                            </div>
                            <div className="flex gap-5 items-center justify-center">
                                <Button onClick={() => {
                                    setSelectedTask(el)
                                    setOpenEditMenu(true)
                                }} variant="contained" color="warning">Edit</Button>
                                <Button onClick={() => dispatch(deleteTask(el.id))} variant="contained" color="error">Delete</Button>
                            </div>
                        </div>
                    ))
                }
            </div>

            <AddMenu state={openAddMenu} changeState={setOpenAddMenu}/>
            <EditMenu state={openEditMenu} changeState={setOpenEditMenu} selectedTask={selectedTask}/>
        </>
    )
}