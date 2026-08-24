import { Button } from "@mui/material";
import { useAtom, useAtomValue } from "jotai";
import { useParams } from "react-router";
import { contactsAtom, getContactsAtom, getFolderByIdAtom, selectedFolderAtom } from "../store/foldersAtom";
import { useEffect } from "react";
import { Folder, UserPlus, Users, ArrowLeft } from "lucide-react";


export default function FolderInfo() {
  const { id } = useParams();
  const mainFolder = useAtomValue(selectedFolderAtom);
  const [, getFolder] = useAtom(getFolderByIdAtom);

  const contacts = useAtomValue(contactsAtom)
  const [,getContacts] = useAtom(getContactsAtom)

  useEffect(() => {
    getFolder(id);
  }, []);
  useEffect(() => {
    getContacts(id)
  },[])

  console.log(contacts);

  const folderColor = mainFolder.color
  return (
    <div className="max-w-300 m-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
      <div className="flex justify-between">

        <div className="flex items-center gap-4 z-10">
          <div
            className="p-3.5 rounded-xl border border-slate-700/50 shadow-inner flex items-center justify-center"
            style={{ backgroundColor: `${folderColor}15` }}>
            <Folder
              className="w-8 h-8"
              style={{ fill: folderColor, stroke: folderColor }}
              />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{mainFolder.name || "Загрузка..."}</h1>
            <p className="text-slate-400 text-sm mt-0.5 flex items-center gap-2">Папка контактов и долгов</p>
          </div>
        </div>
        
        <Button
          variant="contained"
          color="success"
          startIcon={<UserPlus className="w-5 h-5" />}
          sx={{ borderRadius: "12px", textTransform: "none", fontWeight: 600, px: 3, py: 1.2, zIndex: 10,}}>
          Добавить новый контакт
        </Button>
      </div>
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xl font-bold text-white">Список контактов</h2>
          </div>
        </div>

        {
          contacts.length < 1 ?
          <div className="flex flex-col items-center justify-center py-16 px-4 rounded-2xl bg-slate-900/30 border border-dashed border-slate-800 text-center">
            <Users className="w-12 h-12 text-slate-600 mb-3" />
            <p className="text-slate-300 font-medium text-base">Контактов пока нет</p>
            <p className="text-slate-500 text-sm mt-1 max-w-xs">Нажмите «Добавить новый контакт», чтобы привязать должника или кредитора к этой папке.</p>
          </div>
          :
          <div className="flex flex-wrap gap-5">
            {
              contacts.map((contact) => (
                <div className="flex flex-col items-center gap-5">
                  <UserPlus/>
                </div>
              ))
            }
          </div>
        }
      </section>
    </div>
  );
}