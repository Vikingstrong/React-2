import { createSlice } from '@reduxjs/toolkit'


interface initialValueTypes{
    id: number,
    name: string,
    description: string
}

const initialState:initialValueTypes[] = [
    {
        id: 1,
        name: "Jon",
        description: "Opisanie"
    }
];

export const todoSlice = createSlice({
    name: "todoTasks",
    initialState,
    reducers:{
        deleteTask: ((state, action) => {
            return state.filter(el => el.id != action.payload)
        }),
        addTask: ((state, action) => {
            state.push(action.payload)
        }),
        editTask: ((state, action) => {
            return state.map(el =>
                el.id == action.payload.id ?{
                    ...el,
                    ...action.payload
                } : el
            )
        })
    }
})

export const {deleteTask, addTask, editTask} = todoSlice.actions;
export default todoSlice.reducer;