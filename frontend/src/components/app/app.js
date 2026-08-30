import { BrowserRouter, Routes, Route } from "react-router-dom"
import { GlobalStyle } from "./styles";
import ResponsePage from "/src/components/pages/response-team-page/response-team";
import ObjctsInfoLayer from "/src/components/layouts/objects-layer/objects-layer";

export default function App() {
  return (
    <BrowserRouter >
      <GlobalStyle />
      <Routes >
        <Route path="/rrt" element={ < ResponsePage />} />
        <Route path="/rrt/:id" element={ < ResponsePage />} />
        <Route path="/objects-info" element={ <ObjctsInfoLayer />} />
      </Routes> 
    </BrowserRouter>
  )
}
