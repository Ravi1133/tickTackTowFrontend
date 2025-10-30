import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchResults } from '../api/api'


const initialState = {
  winners:[],
    board: Array(9).fill(null),
    isXTurn: true,
    winner: null,
    status: 'idle',
}

export const getInitialBoard = createAsyncThunk(
  'board/fetchBoard',
  async () => {
    const data = await fetchResults();
    return data.data;
  }
);
export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  
  reducers: {

  },

  extraReducers:(builder)=>{
       builder
      .addCase(getInitialBoard.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getInitialBoard.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.board = action.payload;
      })
      .addCase(getInitialBoard.rejected, (state) => {
        state.status = 'failed';
      });
  }
})

// Action creators are generated for each case reducer function
export const { } = counterSlice.actions

export default counterSlice.reducer