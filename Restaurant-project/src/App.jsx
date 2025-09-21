import { Route, Routes } from "react-router"
import Contact from "./pages/Contact"
import Home from "./pages/Home"
import Nav from "./components/Nav"
import MenuPage from "./pages/MenuPage"

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/menu' element={<MenuPage />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
