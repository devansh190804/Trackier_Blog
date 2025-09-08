import React, { useContext } from 'react'
import { Route, Routes } from 'react-router-dom'
import EditorPage from './pages/EditorPage'
import Home from './pages/home'
import Signin from './pages/signin'
import Signup from './pages/signup'
import PublishForm from './components/PublishForm'
import { createContext } from 'react'



  // export const AuthContext = createContext({ });

const App = () => {

  
  return (
    // <AuthContext.Provider >
    <div>
      <Routes>
          <Route path='/editor' element={<EditorPage />}/>
          <Route path='/publish' element={<PublishForm />}/>
          <Route path='/' element={<Home />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />  
        
        
         {/* <Route path='/blog' element={<Blog />}/> */}
      </Routes>
    </div>
    // </AuthContext.Provider>
  )
}

export default App