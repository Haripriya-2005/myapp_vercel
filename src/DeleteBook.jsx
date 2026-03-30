import { useState } from "react"
import axios from "axios"

function DeleteBook()
{
  const[id,setId]=useState("")

  const del=async()=>{
    const res=await axios.post("http://localhost:8080/book/delete?id="+id)
    alert(res.data)
  }

  return(
    <>
    <h2>Delete Book</h2>

    <input placeholder="Book ID" onChange={(e)=>setId(e.target.value)}/>
    <button onClick={del}>Delete</button>
    </>
  )
}

export default DeleteBook