import { TodoObj } from './todoZus';
import { create } from "zustand";

export interface TodoObj{
    description: string,
    email: string,
    status: boolean,
    psevdoId: string,
}

export interface IUseTodo{
    todo: TodoObj[];
    changeStatus: (id:string) => void
    deleteTaskZus: (id:string) => void
    addTaskZus: (newObj:TodoObj) => void
}

export const useZusTodo = create<IUseTodo>((set, get) => ({
    todo: [
        {
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Pariatur odit dolorem illo dicta sit impedit?",
            email: "testemail@gmail.com",
            status: false,
            psevdoId: crypto.randomUUID()
        }
    ],
    changeStatus: (id:string) => set(state => ({
        todo: state.todo.map((el) => (
            el.psevdoId == id ? {
                ...el,
                status: !el.status
            } : el
        ))
    })),
    deleteTaskZus: (id:string) => set(state => ({
        todo: state.todo.filter((el) => (
            el.psevdoId != id
        ))
    })),
    addTaskZus: (newTask:TodoObj) => set(state => ({
        todo: [
            ...state.todo,
            newTask
        ]
    })),
    editTaskZus: (editedTask: TodoObj) => set((state) => {
        const finded = state.todo.find((el) => (
            el.psevdoId == editedTask.psevdoId
        ))
        if(finded){
            
        }
    })
}));