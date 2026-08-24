import { useAtom, useAtomValue } from "jotai"
import { userToken } from "../store/authAtom"
import { NavLink, useNavigate } from "react-router"
import { foldersAtom, getFoldersAtom } from "../store/foldersAtom"
import { Button } from "@mui/material"
import { EllipsisVertical, Folder, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import CreateFolderMenu from "../ components/widget/CreateFolderMenu"
import { fetchUserAtom } from "../store/userAtom"


interface Ifolder{
    id: string,
    user_id: string,
    name: string,
    color: string,
    created_at: string,
    updated_at: string
}


export default function Folders() {
    const token = useAtomValue(userToken)
    const navigate = useNavigate()

    const folders = useAtomValue(foldersAtom)
    const [, getFolders] = useAtom(getFoldersAtom)

    useEffect(() => {
        getFolders()
    }, [])

    const [openCreate, setOpenCreate] = useState(false)

    const [,getUser] = useAtom(fetchUserAtom)
    useEffect(() => {
      getUser()
    }, [])
    
    if(!token){
        navigate('/login')
    }
    return (
        <>
            <div className="flex max-w-300 m-auto pt-10 flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-800">
                <div>
                    <h1 className="text-3xl font-extrabold text-white">Мои Папки</h1>
                    <p className="text-slate-400 text-sm mt-1">Организуйте свои долги и контакты по категориям</p>
                </div>
                <Button
                    onClick={() => setOpenCreate(true)} 
                    variant="contained" 
                    color="success"
                    startIcon={<Plus className="w-5 h-5" />}
                    sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 600, px: 3 }}
                >
                    Создать папку
                </Button>
            </div>
            <section className="flex max-w-300 m-auto w-full px-5 lg:px-0 py-10">
                {
                    folders.length < 1 ? 
                    <div className="flex justify-center w-full text-4xl font-semibold lg:py-40">
                        <h1>Not Have Folders</h1>
                    </div>
                    :
                    <div className="flex flex-wrap gap-5">
                        {
                            folders.map((folder:Ifolder) => (
                                <NavLink to={`/folders/${folder.id}`} key={folder.id}>
                                    <div className="flex  group overflow-hidden cursor-pointer lg:w-35 relative gap-3 items-center flex-col p-8 rounded-lg bg-slate-900/40 border border-slate-800/80 hover:border-slate-700/80 hover:bg-slate-800/50 transition-all duration-200">
                                        <EllipsisVertical className="absolute w-8 h-8 p-1 -right-7 top-2 group-hover:-translate-x-8 transition-all hover:bg-[#2a2b2b87] rounded-4xl" color="#ffffff" />
                                        <Folder 
                                            style={{
                                              fill: folder.color,
                                              stroke: folder.color,
                                              filter: "drop-shadow(0px 4px 10px rgba(0, 0, 0, 0.3))",
                                            }}
                                            className="w-10 h-10"
                                        />
                                        <p className="font-semibold">{folder.name}</p>
                                    </div>
                                </NavLink>
                            ))
                        }
                    </div>
                }
            </section>

            <CreateFolderMenu open={openCreate} onClose={() => setOpenCreate(false)}/>
        </>
    )
}
