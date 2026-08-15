import { createSlice } from "@reduxjs/toolkit"


interface TodoObj{
    id: number,
    name: string,
    description: string,
    status: boolean
}

const initialState:TodoObj[] = [
    {
        id: 1,
        name: "First",
        description: "Description",
        status: false
    }   
]

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers:{
        deleteTask: ((state, action) =>{
            return state.filter(el => el.id != action.payload)
        }),
        changeStatus: ((state,action) =>{
            return(
                state.map(el =>
                    el.id == action.payload ? {
                        ...el,
                        status: !el.status
                    } : el
                )
            )
        }),
        addTask: ((state, {payload}) => {
            state.push(payload)
        }),
        editTask: ((state, action) => {
            return(
                state.map(el => 
                    el.id == action.payload.id ?{
                        ...el,
                        ...action.payload
                    } : el
                )
            )
        })
    }
})

export const {deleteTask,  changeStatus, addTask, editTask} = todoSlice.actions
export default todoSlice.reducer