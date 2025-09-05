import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navigation from './Components/Navigation/Navigation'
import { Route, Routes } from 'react-router-dom'
import Layout from './Components/Layouts/Layout'
import HomePage from './Pages/Home/Home'
import ProfilePage from './Pages/Profile/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path='profile' element={<ProfilePage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
