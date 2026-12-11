
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./home"
import Country from "./country"


function App() {
  return (
    <BrowserRouter>
      <Routes>
       <Route path="/" element={<Home />} /> 
       <Route path="/country/:id" element={<Country />} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default App
