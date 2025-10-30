import  axios  from "axios"

let baseURL="http://localhost:4000"

let fetchResult=`${baseURL}/api/history`
let saveResult=`${baseURL}/api/game`



export const fetchResults=async()=>{
   let result= await axios.post(fetchResult,{})
   console.log(result,"result")
   return result
}
export const saveResults=async(data)=>{
   let result= await axios.post(saveResult,{...data})
   return result
}
