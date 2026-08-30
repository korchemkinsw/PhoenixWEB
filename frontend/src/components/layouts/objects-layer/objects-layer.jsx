import React, {useState, useEffect} from "react";
import Header from "/src/components/layouts/header/header";
import Footer from "/src/components/layouts/foorer/footer.jsx"
import ObjctsInfoPage from "/src/components/pages/objects-info-page/objects-info";
import { StyledWrapper, StyledCounter } from "./styles";

export default function ObjctsInfoLayer() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null);
  const [companyList, setList] = useState([]);

  useEffect(() => { 
    const fetchStreamCompany = async () => {
      try {
        setLoading(true)
        const response = await fetch('/phoenix/stream-company/')
        if (!response.ok || !response.body) {
          throw response.statusText
        }
        const reader = response.body.getReader()
        const decoder = new TextDecoder()

        while (true) {
          const {value, done} = await reader.read()
          if (done) {
            setLoading(false)
            break
          }
          decoder.decode(value, {stream: true}).split('\n').map((decodeChunk) => {
            try {
              decodeChunk && setList(prevValue => [...prevValue, JSON.parse(decodeChunk)])
            } catch (error) {
              setError(error)
            }
          })
        }
      } catch (error) {
        setLoading(false)
        setError(error)
      }
    }
    fetchStreamCompany()
  }, []);
  return (
    <StyledWrapper>
      <Header />
      <ObjctsInfoPage companyList={companyList} />
      <StyledCounter>{loading ? 'Загрузка':'Объектов'}: {companyList.length}</StyledCounter>
      <Footer />
    </StyledWrapper>
  )
}