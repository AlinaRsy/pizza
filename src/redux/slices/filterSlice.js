import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    categoryId: 0,
    sortType: 0,
    currentPage: 0,
    searchValue: ''
}
const filterSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setCategoryId(state,action){
            state.categoryId = action.payload;
        },
        setSortType(state,action){
            state.sortType = action.payload;
        },
        setCurrentPage(state,action){
            state.currentPage = action.payload;
        },
        setSearchValue(state, action){
            state.searchValue = action.payload;
        },
        setFilters(state,action){
            state.categoryId = Number(action.payload.categoryId) || 0;
            state.sortType = Number(action.payload.sortType) || 0;
            state.currentPage = Number(action.payload.currentPage) || 0;
        }
    },
});

export const {setCategoryId,setSortType,setCurrentPage,setSearchValue,setFilters} = filterSlice.actions;
export default filterSlice.reducer;