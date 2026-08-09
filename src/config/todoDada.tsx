import axios from "axios";
import { create } from "zustand";

export const api_Url = 'https://6a3a7461917c7b14c74d895b.mockapi.io/users' 

export const useTodo = create((set,get) => ({
    dataTodo: [],
    getTodo: async() => {
        try {
            const apiData = await axios.get(api_Url);
            set(() => ({dataTodo:apiData.data}))
        } catch (error) {
            console.error(error);
        }
    },
    deleteTodo: async(id:number) => {
        try {
            await axios.delete(`${api_Url}/${id}`)
            get().getTodo();
        } catch (error) {
            console.error(error);
        }
    },
    editTodo: async(newTodo) => {
        try {
            await axios.put(`${api_Url}/${newTodo.id}`, newTodo);
            get().getTodo();
        } catch (error) {
            console.error(error);
        }
    }
}))