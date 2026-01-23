import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/HomeContainer/Home"
 
export default function App (){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}>

      </Route>
    </Routes>
    </BrowserRouter>
  );
}
