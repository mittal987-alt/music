

import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import Premium from './components/Premium'
import Liked from './components/Liked'
import Page from './components/Page'
function App() {


  return (

<BrowserRouter>
<Routes>

  <Route path = "/" element={<Home />} />
  <Route path = "/login" element={<Login />} />
  <Route path = "/signup" element={<Signup />} />
  <Route path = "/premium" element={<Premium />} />
  <Route path = "/liked" element={<Liked />} />
  <Route path = "/page" element={<Page />} />

</Routes>

</BrowserRouter>



 )
}

export default App
