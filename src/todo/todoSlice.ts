import { createSlice } from "@reduxjs/toolkit";


export interface initalType{
    id: string,
    name: string,
    job: string
}

const initialState:initalType[] = [
    {
        id: crypto.randomUUID(),
        name: 'TEST NAME',
        job: "Disagner"
    }
]

export const todoSlice = createSlice({
    name: "todoRedux",
    initialState,
    reducers: {
        deleteTaskRedux: (state, action) => (
            state.filter(el => (
                el.id != action.payload
            ))
        ),
        addTaskRedux: (state, action) => {
            state.push(action.payload)
        }
    }
})


export const { deleteTaskRedux, addTaskRedux} = todoSlice.actions
export default todoSlice.reducer