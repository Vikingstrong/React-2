import { Card } from "#components/ui/card";
import { useEffect, useState } from "react";
import { addImg, addTask, delImg, delTask, editTask, getData } from "../store/todoSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import { Button } from "@base-ui/react/button";
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Home(){

    const mainData = useSelector((state:RootState) => state.todos)
    const {data} = useSelector((state:RootState) => state.todos)
    const dispatch = useDispatch()
    

    useEffect(() => {
        dispatch(getData())
    },[])
    
    
    const [openAddImgMenu, setOpenAddImgMenu] = useState(false)
    const [fileImages, setFileImages] = useState(null)

    
    const [openAdd, setOpenAdd] = useState(false)
    const [addName, setAddName] = useState('')
    const [addDesc, setAddDesc] = useState('')
    const [addFile, setAddFile] = useState(null)


    function send(){
        const formData = new FormData()
        formData.append("name", addName)
        formData.append("description", addDesc)
        if(addFile){
            for (const file of addFile) {
                formData.append('images', file)
            }
        }
        dispatch(addTask(formData))

        setAddName('')
        setAddDesc('')
        setAddFile(null)
        setOpenAdd(false)
    }

    const [edit, setEdit] = useState({
        id: 0,
        name: '',
        description: ''
    })
    const [openEdit, setOpenEdit] = useState(false)

    function openEditMenu(obj){
        setOpenEdit(true)
        setEdit({
            id: obj.id,
            name: obj.name,
            description: obj.description
        })
    }

    function addNewImages(){
        const formData = new FormData();
        if(fileImages){
            for (const file of fileImages) {
                formData.append('images', file)
            }
        }
        dispatch(addImg(fileImages))
    }

    if(mainData.isLoading){
        return(
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-slate-300 border-t-indigo-600 rounded-full animate-spin"></div>
                    <span className="text-slate-600 font-medium tracking-wide">Загрузка...</span>
                </div>
            </div>
        )
    }
    return(
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pb-20">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h1 className="text-4xl font-bold text-slate-800 mb-2">Мои задачи</h1>
                            <p className="text-slate-500">Управляйте своими проектами</p>
                        </div>
                        <button
                            onClick={() => setOpenAdd(true)}
                            className='bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all duration-200 px-6 py-3 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:shadow-indigo-300'>
                            + Создать задачу
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {
                            data.map(el => (
                                <Card key={el.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200 flex flex-col">
                                    <div className="mb-4 -mx-6 -mt-6">
                                        <Swiper
                                          slidesPerView={1}
                                          spaceBetween={0}
                                          navigation
                                          pagination={{ clickable: true }}
                                          className="rounded-t-2xl"
                                        >
                                          {el.images.map((img) => (
                                            <SwiperSlide key={img.id}>
                                              <div className="relative group">
                                                <img
                                                  className="w-full h-56 object-cover rounded-t-2xl"
                                                  src={`https://to-dos-api.softclub.tj/images/${img.imageName}`}
                                                  alt={img.imageName || "Image"}
                                                />
                                                <Button
                                                    onClick={() => dispatch(delImg(img.id))}
                                                    className='absolute top-3 right-3 bg-red-500/90 hover:bg-red-600 backdrop-blur-sm px-4 py-2 rounded-lg text-sm font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
                                                    Удалить
                                                </Button>
                                              </div>
                                            </SwiperSlide>
                                          ))}
                                        </Swiper>
                                    </div>

                                    <h2 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2">{el.name}</h2>
                                    <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-grow">{el.description}</p>

                                    <div className="flex gap-3 mb-3">
                                        <Button
                                            onClick={() => openEditMenu(el)}
                                            className='flex-1 bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all px-4 py-2.5 rounded-xl text-sm font-medium text-white'>
                                            Изменить
                                        </Button>
                                        <Button
                                            onClick={() => dispatch(delTask(el.id))}
                                            className='flex-1 bg-rose-500 hover:bg-rose-600 active:scale-95 transition-all px-4 py-2.5 rounded-xl text-sm font-medium text-white'>
                                            Удалить
                                        </Button>
                                    </div>

                                    <button
                                        onClick={() => setOpenAddImgMenu(true)}
                                        className='w-full border-2 border-dashed border-slate-300 hover:border-indigo-400 hover:bg-indigo-50 transition-all py-2.5 text-slate-600 hover:text-indigo-600 font-medium rounded-xl text-sm'>
                                        + Добавить фото
                                    </button>
                                </Card>
                            ))
                        }
                    </div>
                </div>
            </div>

            <dialog className="backdrop:bg-black/60 rounded-3xl shadow-2xl border-0 p-0" open={openAdd} onClose={() => setOpenAdd(false)}>
                <div className="bg-white rounded-3xl p-8 w-[500px] max-w-[90vw]">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Новая задача</h2>
                    <div className="flex flex-col gap-4">
                        <input
                            onChange={(e) => setAddName(e.target.value)}
                            value={addName}
                            className="border-2 border-slate-200 focus:border-indigo-500 focus:outline-none px-4 py-3 rounded-xl text-slate-700 placeholder:text-slate-400"
                            type="text"
                            placeholder="Название задачи"
                        />
                        <textarea
                            onChange={(e) => setAddDesc(e.target.value)}
                            value={addDesc}
                            className="border-2 border-slate-200 focus:border-indigo-500 focus:outline-none px-4 py-3 rounded-xl text-slate-700 placeholder:text-slate-400 resize-none h-28"
                            placeholder="Описание"
                        />
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 hover:border-indigo-400 transition-colors">
                            <input
                                multiple
                                onChange={(e) => setAddFile(e.target.files)}
                                className="text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-100 file:text-indigo-700 file:font-medium hover:file:bg-indigo-200 file:cursor-pointer cursor-pointer"
                                type="file"
                                accept="image/*"
                            />
                        </div>
                        <div className="flex gap-3 mt-2">
                            <Button
                                onClick={() => setOpenAdd(false)}
                                className='flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-xl font-medium transition-colors'>
                                Отмена
                            </Button>
                            <Button
                                onClick={() => send()}
                                className='flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-colors'>
                                Создать
                            </Button>
                        </div>
                    </div>
                </div>
            </dialog>

            <dialog className="backdrop:bg-black/60 rounded-3xl shadow-2xl border-0 p-0" open={openEdit} onClose={() => setOpenEdit(false)}>
                <div className="bg-white rounded-3xl p-8 w-[500px] max-w-[90vw]">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Редактировать задачу</h2>
                    <div className="flex flex-col gap-4">
                        <input
                            onChange={(e) => setEdit({...edit, name: e.target.value})}
                            value={edit.name}
                            className="border-2 border-slate-200 focus:border-indigo-500 focus:outline-none px-4 py-3 rounded-xl text-slate-700 placeholder:text-slate-400"
                            type="text"
                            placeholder="Название задачи"
                        />
                        <textarea
                            onChange={(e) => setEdit({...edit, description: e.target.value})}
                            value={edit.description}
                            className="border-2 border-slate-200 focus:border-indigo-500 focus:outline-none px-4 py-3 rounded-xl text-slate-700 placeholder:text-slate-400 resize-none h-28"
                            placeholder="Описание"
                        />
                        <div className="flex gap-3 mt-2">
                            <Button
                                onClick={() => setOpenEdit(false)}
                                className='flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-xl font-medium transition-colors'>
                                Отмена
                            </Button>
                            <Button
                                onClick={() => {
                                    dispatch(editTask(edit))
                                    setOpenEdit(false)
                                }}
                                className='flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-colors'>
                                Сохранить
                            </Button>
                        </div>
                    </div>
                </div>
            </dialog>

            <dialog className="backdrop:bg-black/60 rounded-3xl shadow-2xl border-0 p-0" open={openAddImgMenu} onClose={() => setOpenAddImgMenu(false)}>
                <div className="bg-white rounded-3xl p-8 w-[500px] max-w-[90vw]">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Добавить изображения</h2>
                    <div className="flex flex-col gap-4">
                        <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 hover:border-indigo-400 transition-colors text-center">
                            <input
                                multiple
                                onChange={(e) => setFileImages(e.target.files)}
                                className="text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-100 file:text-indigo-700 file:font-medium hover:file:bg-indigo-200 file:cursor-pointer cursor-pointer"
                                type="file"
                                accept="image/*"
                            />
                        </div>
                        <div className="flex gap-3 mt-2">
                            <Button
                                onClick={() => setOpenAddImgMenu(false)}
                                className='flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 rounded-xl font-medium transition-colors'>
                                Отмена
                            </Button>
                            <Button
                                onClick={() => {
                                    addNewImages()
                                    setOpenAddImgMenu(false)
                                }}
                                className='flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition-colors'>
                                Загрузить
                            </Button>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    )
}
