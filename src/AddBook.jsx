import { useState } from "react"
import axios from "axios"

function AddBook()
{
  const[data,setData]=useState({
    title:"",
    author:"",
    category:""
  })

  const change=(e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }

  const submit=async()=>{
    const res=await axios.post("http://localhost:8080/book/add",data)
    alert(res.data)
  }

  return(
    <>
    <h2>Add Book</h2>

    <input name="title" placeholder="Title" onChange={change}/><br/>
    <input name="author" placeholder="Author" onChange={change}/><br/>
    <input name="category" placeholder="Category" onChange={change}/><br/>

    <button onClick={submit}>Add Book</button>
    </>
  )
}

export default AddBook