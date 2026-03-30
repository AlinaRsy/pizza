import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  pizzas: [],
  status: 'loading',
  totalPages: 1,
};
export const fetchPizzas = createAsyncThunk(
  "pizzas/fetchPizzasStatus",
  async (params, thunkApi) => {
    const response = await axios.get("http://localhost:3000/pizzas", {
      params,
    });
    console.log(response)
    return {
       items: response.data.items,
       totalPages: response.data.totalPages
    };
  },
);
const pizzasSlice = createSlice({
  name: "pizzas",
  initialState,
  reducers: {
    setPizzas(state, action) {
      state.pizzas = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzas.pending, (state) => {
        state.status = 'loading';
        state.pizzas = [];
      })
      .addCase(fetchPizzas.fulfilled, (state, action) => {
        state.pizzas = action.payload.items;
        state.status = 'success';
        state.totalPages = action.payload.totalPages;
      })
      .addCase(fetchPizzas.rejected, (state) => {
        state.status = 'error';
        state.pizzas = [];
      });
  },
});
export const { setPizzas } = pizzasSlice.actions;
export default pizzasSlice.reducer;
