import { createSlice, nanoid } from "@reduxjs/toolkit";
 /** nanoid is just used to create unique ids */

 const initialState={
    todos:[{id:1, text:"Hello Ayush"}]
 }
 /** initialState tells how does the store look at the beginning (it can be array or an object)  */


//Creating a slice here, working as a reducer which has a object in createSlice method. It has a name of a slice which is used at the redux toolkit chrome extension.
 export const todoSlice= createSlice({
    name: 'todo',
    initialState,
    reducers:{
        addTodo:(state,action)=>{
            const todo={
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo)
        },
        removeTodo:(state,action)=> {
            state.todos=state.todos.filter((todo)=> todo.id !==action.payload)
        },
    }
})

 // reducers contains properties and functions and whenever we put the functions we just not write the declaration but also definition  (which differs it from the contextAPI)

 // Function always has a state and an action. state gives the access to the values stored in it presently and action is the thing we do to the values

 // in the text we use action.payload to get the text we get as in the todo to be stored this tells what have been done 

 export const {addTodo,removeTodo}= todoSlice.actions

 export default todoSlice.reducer