import { useAtom } from "jotai"
import { addAtom, delAtom, delImgAtom, editAtom, getAtom, loadData } from "../atom/atom"
import { Button, Dialog, DialogTitle, TextField } from "@mui/material"
import { useEffect, useState } from "react"


export default function Home(){

    const [, delTask] = useAtom(delAtom)
    const [, addTask] = useAtom(addAtom)
    const [, editTask] = useAtom(editAtom)
    const [, delImgTask] = useAtom(delImgAtom)

    const [dataUser] = useAtom(loadData)
    

    const [addName, setAddName] = useState('')
    const [addDesc, setAddDesc] = useState('')
    const [addFile, setAddFile] = useState(null)

    const [openEditMenu, setOpenEditMenu] = useState(false)
    const [selectEditTask, setSelectEditTask] = useState({
        id: 0,
        name: '',
        description: ''
    })

    function send(){
        const formData = new FormData()
        formData.append('name', addName)
        formData.append('description', addDesc)
        if(addFile){
            formData.append('images', addFile)
        }

        addTask(formData)
        setAddName('')
        setAddDesc('')
    }

    function openEdit(item){
        setOpenEditMenu(true)
        setSelectEditTask({
            id: item.id,
            name: item.name,
            description: item.description,
        })
    }

    if(dataUser.state == 'loading') {
        return(
            <h1 className="text-6xl font-bold">LOADING...</h1>
        )
    }
    return(
        <>
        <div className="flex items-center justify-center flex-col gap-10 py-25">
            <div className="flex flex-col items-center gap-5">
                <h1 className="text-xl font-bold">ADD NEW TASK MENU</h1>
                <TextField sx={{width: 320}} onChange={(e) => setAddName(e.target.value)} value={addName} placeholder="Name" />
                <TextField sx={{width: 320}} onChange={(e) => setAddDesc(e.target.value)} value={addDesc} placeholder="Description" />
                <input onChange={(e) => setAddFile(e.target.files[0])} className="py-2 px-4 border border-gray-300" type="file" />
                <Button onClick={() => send()} variant="contained" color="success">SEND</Button>
            </div>
            <div className="flex flex-col items-center justify-center gap-10 w-150">
                {
                    dataUser?.data.map(el => (
                        <div key={el.id} className="flex w-150 flex-col text-center bg-black p-5 items-center text-white gap-5 rounded-lg transition-all hover:scale-110 duration-300 hover:rounded-4xl">
                            <div className="flex overflow-auto gap-10 shrink-0">
                                {
                                    el.images.map(img => (
                                        <div key={img.id} className="flex flex-col gap-5 items-center">
                                            <img className="w-50 h-50 rounded-2xl" src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}/>
                                            <Button onClick={() => delImgTask(img.id)} variant="contained" color="error">Delete img</Button>
                                        </div>
                                    ))
                                }
                            </div>
                            <h1 className="text-4xl text-white font-bold">{el.name}</h1>
                            <p className="text-lg font-semibold">{el.description}</p>
                            <div className="flex justify-center gap-5 items-center">
                                <Button onClick={() => openEdit(el)} variant="contained" color="warning">Edit</Button>
                                <Button onClick={() => delTask(el.id)} variant="contained" color="error">Delete</Button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>

        <Dialog open={openEditMenu}>
            <DialogTitle>Edit Menu</DialogTitle>
            <div className="flex flex-col gap-5 py-5 px-5">
                <TextField sx={{width: 350}} onChange={(e) => setSelectEditTask({...selectEditTask, name:e.target.value})} value={selectEditTask.name} placeholder="Name"/>
                <TextField sx={{width: 350}} onChange={(e) => setSelectEditTask({...selectEditTask, description:e.target.value})} value={selectEditTask.description} placeholder="Description"/>
                <div className="flex flex-col gap-5">
                    <Button onClick={() => setOpenEditMenu(false)} variant="contained" color="error">Exit</Button>
                    <Button onClick={() => {
                        editTask(selectEditTask)
                        setOpenEditMenu(false)
                        }} variant="contained" color="success">Save</Button>
                </div>
            </div>
        </Dialog>
        </>
    )
}