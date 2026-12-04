import { createContext, useContext } from "react";

export const ThemeContext = createContext({
    themeMode: "light",
    darkTheme: ()=>{},
    lightTheme: ()=>{},
})

export const ThemeProvider = ThemeContext.Provider 

/* Created a custom hook here  */

export default function useTheme(){
    return useContext(ThemeContext)
}