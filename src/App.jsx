

import { Route, Routes } from 'react-router-dom'
import './App.css'
import User from './pages/User'
import Post from './pages/Post'
import Album from './pages/Album'
import Sidebar from './component/Sidebar'

function App() {
  

  return (
    
      <>
       <Sidebar/>
        <div>
          <Routes>
            <Route path='/' element={<User/>}/>
            <Route path='/posts' element={<Post/>}/>
            <Route path='/albums' element={<Album/>}/>
          </Routes>
        </div>
      </>
     
  
    
  )
}

export default App
