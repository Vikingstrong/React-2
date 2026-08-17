import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


const apiUrl = 'https://to-dos-api.softclub.tj/api/to-dos'

interface ImgObj{
    id: number,
    imageName:string
}

interface TodoObj{
    id: number,
    name: string,
    description: string,
    images:ImgObj[]
}

interface typeInitial{
    data:TodoObj[],
    isLoading: boolean,
    error: boolean
}

const initialState:typeInitial = {
    data: [],
    isLoading: false,
    error: false
};


export const getData = createAsyncThunk('todos/getData', async() =>{
    try {
        const {data} = await axios.get(apiUrl)
        return data.data
    } catch (error) {
        
    }
})
export const addTask = createAsyncThunk('todos/addTask', async(newTask, {dispatch}) => {
    try {
        await axios.post(apiUrl, newTask)
        dispatch(getData())
    } catch (error) {
        
    }
})
export const editTask = createAsyncThunk('todos/editTask', async(newTask, {dispatch})=>{
    try {
        await axios.put(apiUrl, newTask)
        dispatch(getData())
    } catch (error) {
        
    }
})
export const delTask = createAsyncThunk('todos/delTask', async(id, {dispatch}) =>{
    try {
        await axios.delete(`${apiUrl}?id=${id}`)
        dispatch(getData())
    } catch (error) {
        
    }
})

export const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers:{

    },
    extraReducers: (builder) =>{
        builder
            .addCase(getData.pending, (state) =>{
                state.isLoading = true
            })
            .addCase(getData.fulfilled, (state, action) =>{
                state.isLoading = false;
                state.data = action.payload;
            })
            .addCase(getData.rejected, (state) => {
                state.isLoading = false
                state.error = true
            })
    }
})


export default todoSlice.reducer