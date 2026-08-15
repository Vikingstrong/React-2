import { useDispatch, useSelector } from "react-redux"
import {Button, TextField} from '@mui/material';
import { deleteTask } from "../slices/todoSlice";
import type { RootState } from "../store/mainStore";
import CustomDialog from "../components/ui/CustomDialog";
import { useState } from "react";
import AddMenu from "../components/widget/AddMenu";
import EditMenu from "../components/widget/EditMenu";

export default function Home(){
    
    const todoTasks = useSelector((store:RootState) => store.todo)
    const dispatch = useDispatch()
    console.log(todoTasks)

    const [openAddMenu, setOpenAddMenu] = useState(false)
    const [openEditMenu, setOpenEditMenu] = useState(false)

    const [selectedTask, setSelectedTask] = useState({});

    return(
        <>
            <div className="flex flex-col gap-5 items-center py-25">
                <Button onClick={() => setOpenAddMenu(true)} variant="contained" color="success">ADD NEW TASK</Button>
                {
                    todoTasks.map(task => (
                        <div className="flex w-100 items-center rounded-lg flex-col p-5 gap-5 bg-black text-white" key={task.id}>
                            <h1 className="text-4xl font-bold">{task.name}</h1>
                            <p className="text-lg font-semibold">{task.description}</p>
                            <div className="flex gap-5 pt-10">
                                <Button onClick={() => {setOpenEditMenu(true); setSelectedTask(task)}} variant="contained" color="warning">Edit</Button>
                                <Button onClick={() => dispatch(deleteTask(task.id))} variant="contained" color="error">Delete</Button>
                            </div>
                        </div>
                    ))
                }
            </div>

            <AddMenu opened={openAddMenu} change={setOpenAddMenu}/>
            <EditMenu opened={openEditMenu} change={setOpenEditMenu} editedTask={selectedTask} key={selectedTask.id}/>
        </>
    )
}