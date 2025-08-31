import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import Premium from './components/Premium'
import Liked from './components/Liked'
import Page from './components/Page'
import Player from './components/Player'
import { PlayerProvider } from './components/PlayerContext'
import UploadSong from './components/UploadSong'

function App() {
  return (
    <PlayerProvider>
      <BrowserRouter>
        <div style={{ paddingBottom: "100px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/premium" element={<Premium />} />
            <Route path="/liked" element={<Liked />} />
            <Route path="/upload" element={<UploadSong/>} />
            

            <Route path="/page" element={<Page />} />
          </Routes>
        </div>

        {/* Global persistent music bar */}
        
      </BrowserRouter>
    </PlayerProvider>
  )
}

export default App
