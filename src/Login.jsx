import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Login()
{
  const navigate = useNavigate()

  const[data,setData] = useState({
    name:"",
    password:""
  })

  const change = (e)=>{
    setData({...data,[e.target.name]:e.target.value})
  }

  const submit = async()=>{

    try{

      const res = await axios.post(
        "http://localhost:8080/reader/login",
        data
      )

      alert(res.data)

      if(res.data === "Login Successful")
      {
        navigate("/home")
      }

    }
    catch(err)
    {
      alert("Invalid Credentials")
    }

  }

  return(
    <>
      <h2>Login</h2>

      <input
        name="name"
        placeholder="Name"
        onChange={change}
      /><br/>

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={change}
      /><br/>

      <button onClick={submit}>Login</button>
    </>
  )
}

export default Login