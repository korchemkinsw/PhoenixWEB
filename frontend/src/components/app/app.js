import { BrowserRouter, Routes, Route } from "react-router-dom"
import { GlobalStyle } from "./styles";
import ObjctsInfoPage from "/src/components/pages/objects-info-page/objects-info";
import Scroll from "../ui/scroll/scroll";

export default function App() {
  return (
    <BrowserRouter >
      <GlobalStyle />
      <Routes >
        <Route path="/" element={<Scroll />} />
        <Route path="/objects-info" element={ <ObjctsInfoPage />} />
      </Routes> 
    </BrowserRouter>
  )
}
