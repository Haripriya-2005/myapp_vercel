import { Link } from "react-router-dom"

function Home()
{
  return(
    <>
    <h2>Library Home</h2>

    <Link to="/searchBook">Search Book</Link><br/>
    <Link to="/viewBooks">View Books</Link><br/>

    <h3>Admin</h3>

    <Link to="/addBook">Add Book</Link><br/>
    <Link to="/updateBook">Update Book</Link><br/>
    <Link to="/deleteBook">Delete Book</Link>
    </>
  )
}

export default Home