// This tracks the authentication

import { createSlice } from "@reduxjs/toolkit";

const initialState={
    status:false,
    userData: null,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers:{
        login:(state,action)=>{
            state.status=true;
            state.userData=action.payload.userData;
        },
        logout:(state,action)=>{
            state.status=false;
            state.userData=null;
        }
// login and logout here are the actions of this reducer.
    },
});
// this is to track if the user is authenticated or not, we ask the store every time 

export const {login,logout}=authSlice.actions;
export default authSlice.reducer;