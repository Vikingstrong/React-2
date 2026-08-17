import { useEffect, useState } from "react"
import { delTask, getData } from "../slices/todoSlice"
import { useDispatch, useSelector } from "react-redux";
import { Button, CircularProgress } from "@mui/material";
import type { RootState } from "../store/store";
import AddMenu from "../components/ui/AddMenu";
import EditMenu from "../components/ui/EditMenu";


export default function Home(){
    
    const todoData = useSelector((store:RootState) => store.todoData)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getData())
    }, [])

    const [openAddMenu, setOpenAddMenu] = useState(false)
    const [openEditMenu, setOpenEditMenu] = useState(false)
    const [selectedTask, setSelectedTask] = useState({})
    
    if(todoData.isLoading){
        return(
            <div className="flex items-center justify-center w-full min-h-screen">
                <CircularProgress/>
            </div>
        )
    }
    

    return(
        <>
            <div className="flex flex-col gap-10 py-20 items-center">
                <Button onClick={() => setOpenAddMenu(true)} variant="contained" color="success">ADD NEW TASK</Button>
                <div className="flex w-full flex-wrap gap-5 max-w-300 m-auto">
                    {
                        todoData.data.map(el => (
                            <div key={el.id} className="flex flex-col items-center w-[23.5%] text-white bg-black rounded-lg p-5">
                                <p>TaskId: {el.id}</p>
                                <h1 className="text-2xl text-center font-bold">{el.name}</h1>
                                <p>{el.description}</p>
                                <div className="flex gap-5 justify-center w-full pt-10">
                                    <Button onClick={() => { 
                                        setOpenEditMenu(true);
                                        setSelectedTask(el) }} variant="contained" color="warning">Edit</Button>
                                    <Button onClick={() => dispatch(delTask(el.id))} variant="contained" color="error">Delete</Button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>

            <AddMenu state={openAddMenu} change={setOpenAddMenu}/>
            <EditMenu state={openEditMenu} change={setOpenEditMenu} selectedTask={selectedTask}/>
        </>
    )
}