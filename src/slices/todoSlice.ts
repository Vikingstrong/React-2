import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"


const api = 'https://to-dos-api.softclub.tj/api/to-dos'

interface TodoObj{
    id: number,
    name: string,
    description: string,
    isCompleted: boolean,
    images: [
        {
            id:number,
            imageName:string
        }
    ]
}

export const getData = createAsyncThunk('todos/getData', async () => {
    try {
        const {data} = await axios.get(api)
        return data.data
    } catch (error) {
        console.error(error);
    }
})
export const delTask = createAsyncThunk('todos/delTask', async (id:number, {dispatch}) =>{
    try {
        await axios.delete(`${api}?id=${id}`)
        dispatch(getData())
    } catch (error) {
        
    }
})
export const addTask = createAsyncThunk('todos/addTask', async (obj:TodoObj, {dispatch}) =>{
    try {
        await axios.post(api, obj)
        dispatch(getData())
    } catch (error) {
        
    }
})
export const editTask = createAsyncThunk('todos/editTask', async (obj:TodoObj, {dispatch}) =>{
    try {
        await axios.put(api, obj)
        dispatch(getData())
    } catch (error) {
        
    }
}) 

interface TodoState{
    data: TodoObj[],
    isLoading: boolean
}
const initialState:TodoState = {
    data: [],
    isLoading: false
}


export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers:{
        // changeStatus: ((state,action) =>{
        //     return(
        //         state.map(el =>
        //             el.id == action.payload ? {
        //                 ...el,
        //                 isCompleted: !el.isCompleted
        //             } : el
        //         )
        //     )
        // }),
        // addTask: ((state, {payload}) => {
        //     state.push(payload)
        // }),
        // editTask: ((state, action) => {
        //     return(
        //         state.map(el => 
        //             el.id == action.payload.id ?{
        //                 ...el,
        //                 ...action.payload
        //             } : el
        //         )
        //     )
        // })
    },
    extraReducers:(builder)=> {
        builder.addCase(getData.pending, (state,action) =>{
            state.isLoading = true
        }).addCase(getData.fulfilled,(state,action) =>{
            state.isLoading = false,
            state.data = action.payload
        }).addCase(getData.rejected, (state, action) =>{
            state.isLoading = false
        })
    }
})

// export const {deleteTask,  changeStatus, addTask, editTask} = todoSlice.actions
export default todoSlice.reducer