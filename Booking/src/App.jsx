import { Route, Routes } from "react-router"
import Home from "./pages/Home"
import About from "./pages/About"
import Nav from "./components/Nav"
import Hotels from "./components/HotelList"
import HotelInfo from "./pages/HotelInfo"
import Confirmation from "./pages/Confirmation"

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotel/:id" element={<HotelInfo />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </>
  )
}

export default App