import { useState } from "react"
import axios from "axios"

function Register(){

const[data,setData]=useState({
name:"",
email:"",
password:""
})

const change=(e)=>{
setData({...data,[e.target.name]:e.target.value})
}

const submit=async()=>{

const res = await axios.post(
"http://localhost:8080/reader/register",
data
)

alert(res.data)

}

return(
<>
<h2>Register</h2>

<input name="name" placeholder="Name" onChange={change}/><br/>
<input name="email" placeholder="Email" onChange={change}/><br/>
<input name="password" placeholder="Password" onChange={change}/><br/>

<button onClick={submit}>Register</button>

</>
)

}

export default Register