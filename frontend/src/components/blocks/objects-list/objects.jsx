import React, {useRef, useEffect, useState} from "react";
import SearchForm from "/src/components/blocks/search-min/search-min";
import { StyledList, StyledRow, StyledWrapper, StyledHead } from "./styles";

export default function ObjectsList ({companyList, panels, setCompany}) {
  const [q, setQ] = useState("")
  const [select, setSelect] = useState()
  const selectIndex = companyList.findIndex(item => item.company_id === select)
  const [start, setStart] = useState(0)
  const listRef = useRef(null)
  const [height, setHeight] = useState(0)
  const heightRow = 25
  useEffect(() => {
    if (listRef.current) {
      q == "" ? listRef.current.scrollTop = start*heightRow : listRef.current.scrollTop = 0
      setHeight(listRef.current.offsetHeight)
    }
  },[])
  const list = companyList.filter(company => (
    company.company_id.toLowerCase().includes(q.toLowerCase())||
    company.companyname.toLowerCase().includes(q.toLowerCase())||
    company.address.toLowerCase().includes(q.toLowerCase())
  ))
  const visibleRows = Math.floor(height/heightRow)
  const afterRows = list.length > visibleRows ? list.length-start-visibleRows : 0
  const handleScroll = (event) => {
    const scrollPosition=event.currentTarget.scrollTop
    scrollPosition&&afterRows+1 ? setStart(Math.floor(scrollPosition/heightRow)) : setStart(Math.floor(start))
  }

  return(
    <StyledWrapper>
    <SearchForm 
      find={q} 
      setFind={setQ} 
      indexStart={selectIndex < 0 ? 0 : selectIndex < companyList.length - visibleRows ? selectIndex:companyList.length - visibleRows} 
      setStart={setStart} 
    />
    <StyledHead>
      <span></span>
      <span>Объект</span>
      <span>Гр.</span>
      <span>Название</span>
      <span>Адрес</span>
    </StyledHead>
    <div ref={listRef} style={{display: 'block', width: '100%', height: '100%', overflowY: 'scroll'}} onScroll={handleScroll}>
      <StyledList style={{display: 'block', height: `${height}px`, marginTop: `${start*heightRow+10}px`, marginBottom: `${afterRows*heightRow}px`}}>
        {
          list.length && list.slice(start, start+visibleRows).map((item, index) => (
            <StyledRow 
              key={item.company_id} 
              onClick={()=>select===item.company_id?setCompany(item.company_id):setSelect(item.company_id)}
              className={select===item.company_id&&"select"}
            >
              <span className={
                panels.find(panel => panel.panel_id===item.company_id.split('#',1)[0]).testpanel ? "test" : 
                panels.find(panel => panel.panel_id===item.company_id.split('#',1)[0]).disabled ? "disabled" : "act"} />
              <span>{item.company_id.split('#',2)[0]}</span>
              <span>{item.company_id.split('#',2)[1]}</span>
              <span>{item.companyname}</span>
              <span>{item.address}</span>
            </StyledRow>
          ))
        }
      </StyledList>
    </div>
    </StyledWrapper>
  )
}