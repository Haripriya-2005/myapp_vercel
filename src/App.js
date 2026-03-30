import { BrowserRouter, Route, Routes } from "react-router-dom"

import DashBoard from "./DashBoard"
import Register from "./Register"
import Login from "./Login"
import Home from "./Home"

import SearchBook from "./SearchBook"
import ViewBooks from "./ViewBooks"
import ViewPDF from "./ViewPDF"

import AddBook from "./AddBook"
import UpdateBook from "./UpdateBook"
import DeleteBook from "./DeleteBook"

// Import the new Welcome page
import WelCome from "./WelCome"

import UserWelcome from "./UserWelcome";
import SignUpPage from "./SignUpPage";
import SignInPage from "./SignInPage";
import BookLibrary from "./BookLibrary";

function App()
{
   return(
      <>
      <BrowserRouter>
         <Routes>
            {/* Welcome page as default */}
            <Route path="/" element={<WelCome/>}/>

         <Route path="/user" element={<UserWelcome/>}/>
         <Route path="/signin" element={<SignInPage/>}/>
         <Route path="/signup" element={<SignUpPage/>}/>
         <Route path="/bl" element={<BookLibrary/>}/>

            {/* Admin dashboard */}
            <Route path="/h" element={<DashBoard/>}/>

            {/* Reader registration/login */}
            <Route path="/register" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/home" element={<Home/>}/>

            {/* Book management */}
            <Route path="/searchBook" element={<SearchBook/>}/>
            <Route path="/viewBooks" element={<ViewBooks/>}/>
            <Route path="/viewPDF" element={<ViewPDF/>}/>

            {/* Admin book actions */}
            <Route path="/addBook" element={<AddBook/>}/>
            <Route path="/updateBook" element={<UpdateBook/>}/>
            <Route path="/deleteBook" element={<DeleteBook/>}/>
         </Routes>
      </BrowserRouter>
      </>
   )
}

export default App