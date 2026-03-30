import { Link } from "react-router-dom"

function DashBoard()
{
  return(
    <>
    <h2>Digital Library</h2>

    <Link to="/register">Register</Link><br/>
    <Link to="/login">Login</Link>

    </>
  )
}

export default DashBoard