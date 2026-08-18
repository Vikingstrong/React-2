import axios from "axios";
import { atom } from "jotai";
import { loadable } from "jotai/utils";
import { atomWithRefresh } from "jotai/utils";

const url = 'https://to-dos-api.softclub.tj/api/to-dos'

export const atomData = atom([{
    id: '1',
    name: 'First',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam repudiandae minus cumque sit, voluptas officiis suscipit rem, fugiat natus, esse tempore modi quo neque deleniti id asperiores nostrum culpa quod?'
}])

// export const delAtom = atom(null, (get,set,id) => {
//     const newArr = get(atomData).filter(el => el.id != id)
//     set(atomData, newArr)
// })

// export const addAtom = atom(null, (get,set,newObj) => {
//     const newData = [...get(atomData), (newObj)]
//     set(atomData, newData)
// })

// export const editAtom = atom(null, (get,set,newObj) => {
//     const updArr = get(atomData).map(el => 
//         el.id == newObj.id ? {
//            ...el, name: newObj.name, description: newObj.description 
//         } : el
//     )
//     set(atomData, updArr)
// })



export const getAtom = atomWithRefresh(async() => {
    try {
        const {data} = await axios.get(url)
        return data.data
    } catch (error) {
        console.error(error)
    }
})
export const loadData=loadable(getAtom)

export const delAtom = atom(null,async(get,set,id) => {
    try {
        await axios.delete(`${url}?id=${id}`)
        set(getAtom)
    } catch (error) {
        
    }
})
export const editAtom = atom(null, async(get,set,obj) => {
    try {
        await axios.put(url, obj)
        set(getAtom)
    } catch (error) {
        
    }
})
export const addAtom = atom(null, async(get,set,obj) =>{
    try {
        await axios.post(url, obj)
        set(getAtom)
    } catch (error) {
        
    }
})
export const delImgAtom = atom(null, async(get,set,id) =>{
    try {
        await axios.delete(`${url}/images/${id}`)
        set(getAtom)
    } catch (error) {
        
    }
})