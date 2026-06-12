import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Menupage from "./pages/Menupage";
import Aboutpage from "./pages/Aboutpage";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/menu" element={<Menupage />} />
          <Route path="/about" element={<Aboutpage />} />
        </Routes>
      </BrowserRouter>


    </>

  )
}
export default App;

