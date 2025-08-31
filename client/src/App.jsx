import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import UserAuthForm from './pages/UserAuthForm'

const App = () => {
  return (
    <div>
      <Routes>
         <Route path='/' element={<Home />}>
              <Route path='signin' element={<UserAuthForm type="sign-in"/>}/>
              <Route path='signup' element={<UserAuthForm type="sign-up"/>}/>
         </Route>
        
         {/* <Route path='/blog' element={<Blog />}/> */}
      </Routes>
    </div>
  )
}

export default App