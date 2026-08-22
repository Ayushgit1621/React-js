import { useEffect,useState } from "react";
function useCurrencyinfo(currency){
    // returns a data, here we are calling an API when  this hook is used for a purpose 
    // useEffect (()=>{},[]) first is callback func and second is dependency array that if these appear then it will be called back again

    const [data, setData]=useState({})// empty object bcz if no fetch call comes so it wont crash 
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((response)=>response.json())
        .then((response)=> setData(response[currency]))
        console.log(data);
    },[currency])
    console.log(data);
    
    return data
};

export default useCurrencyinfo;