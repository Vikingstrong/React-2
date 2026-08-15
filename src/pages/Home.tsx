import { Button, CircularProgress, TextField } from "@mui/material"
import { delTask, editTask } from "../slices/todoSlice"
import type { RootState } from "../store/store"
import { useDispatch, useSelector } from "react-redux"
import AddMenu from "../components/ui/AddMenu"
import { useEffect, useState } from "react"
import { getData } from "../slices/todoSlice"
import CustomDialog from "../components/ui/CustomDialog"
// import EditMenu from "../components/ui/EditMenu"


export default function Home(){

    
    
    const todos = useSelector((store:RootState) => store.todoMain)
    const dispatch = useDispatch()
    console.log(todos.data)
    
    useEffect(() =>{
        dispatch(getData())
    }, [])

    const [openAddMenu, setOpenAddMenu] = useState(false)
    const [openEditMenu, setOpenEditMenu] = useState(false)
    const [edited, setEdited] = useState({
        id: 0,
        name: '',
        description: ''
    })
    
    if(todos.isLoading){
        return(
            <div className="flex flex-col w-full min-h-dvh items-center justify-center">
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
                <CircularProgress/>
            </div>
        )
    }

    function openEdit(obj){
        setOpenEditMenu(true)
        setEdited({
            id: obj.id,
            name: obj.name,
            description: obj.description
        })
    }
    function saveEdit(){
        dispatch(editTask(edited))
        setOpenEditMenu(false)
    }

    return(
        <>
            <div className="flex flex-col gap-5 items-center py-20">
                <Button onClick={() => setOpenAddMenu(true)} variant="contained" color="success">ADD NEW TASK</Button>
                {
                    todos.data.map(el => (
                        <div key={el.id} className="flex transition-all duration-250 hover:scale-110 hover:rounded-4xl flex-col w-150 rounded-xl gap-5 p-5 items-center bg-black text-white">
                            <h1 className="text-4xl font-bold">{el.name}</h1>
                            <p className="text-lg">{el.description}</p>
                            <p className={`${el.isCompleted ? 'text-green-500' : 'text-red-500'} text-lg font-semibold`}>{el.isCompleted ? "Complited" : "Not Complited"}</p>
                            <div className="flex gap-5 items-center justify-center">
                                <Button onClick={() => {
                                    openEdit(el)
                                    setOpenEditMenu(true)
                                }} variant="contained" color="warning">Edit</Button>
                                <Button onClick={() => dispatch(delTask(el.id))} variant="contained" color="error">Delete</Button>
                            </div>
                        </div>
                    ))
                }
            </div>

            <AddMenu state={openAddMenu} changeState={setOpenAddMenu}/>
            
            <CustomDialog isOpen={openEditMenu} title='Edit Menu'>
                <form className="flex flex-col gap-5" onSubmit={(e) => {
                    e.preventDefault()
                    saveEdit()
                }}>
                    <TextField onChange={(e) => setEdited({...edited, name: e.target.value})} value={edited.name} sx={{width: 250}} placeholder="Name"/>
                    <TextField onChange={(e) => setEdited({...edited, description: e.target.value})} value={edited.description} sx={{width: 250}} placeholder="Desription"/>
                    <div className="flex justify-center gap-5 w-full">
                        <Button onClick={() => setOpenEditMenu(false)} variant="contained" color="error">Exit</Button>
                        <Button type="submit" variant="contained" color="success">Save</Button>
                    </div>
                </form>
            </CustomDialog>
        </>
    )
}