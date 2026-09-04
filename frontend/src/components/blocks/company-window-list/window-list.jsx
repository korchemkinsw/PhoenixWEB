import React, {useRef, useEffect, useState} from "react";
import VirtualScroll from "/src/components/ui/virtual-scroll/virtual-scroll";
import SearchForm from "/src/components/blocks/search-min/search-min";
import { StyledRow, StyledWrapper, StyledHead } from "./styles";
import api from "/src/api";

export default function WindowList ({companyList, panels, company, setCompany}) {
  const [q, setQ] = useState("")
  const [select, setSelect] = useState()
  const listRef = useRef(null)
  const [height, setHeight] = useState(0)
  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.offsetHeight)
    }
  },[])
  const list = companyList.filter(company => (
    company.company_id.toLowerCase().includes(q.toLowerCase())||
    company.companyname.toLowerCase().includes(q.toLowerCase())||
    company.address.toLowerCase().includes(q.toLowerCase())
    ))
  const rowsOb = new Array(
    list.length
    ).fill(null).map((_, index) => {
      const panel = panels&&panels.length?panels.find(panel => panel.panel_id===list[index].company_id.split('#',1)[0]):" "
      return(
        <StyledRow 
          key={index} 
          onClick={
            () => {
              list[index].company_id !== company && setCompany(list[index].company_id)
              select === index ? setSelect():setSelect(index)
            }
          }
          className={list[index].company_id === company ? "select":""}
        >
          <span className={
            panel.testpanel ? "test" : panel.disabled ? "disabled" : "act"
            }>  </span>
          <span>{list[index].company_id.split('#',2)[0]}</span>
          <span>{list[index].company_id.split('#',2)[1]}</span>
          <span>{list[index].companyname}</span>
          <span>{list[index].address}</span>
        </StyledRow>
      )
    }
  )

  return (
    <StyledWrapper>
      <SearchForm find={q} setFind={setQ} />
      <StyledHead>
        <span></span>
        <span>Объект</span>
        <span>Гр.</span>
        <span>Название</span>
        <span>Адрес</span>
      </StyledHead>
      <div ref={listRef} style={{display:"block", height: "100%", width: "100%"}}>
        <VirtualScroll
          rowHeight={25}
          totalItems={list.length}
          containerHeight='93%'
          items={rowsOb}
          visibleItemsLength={Math.ceil(height/25)}
        />
      </div>
    </StyledWrapper>
  )
}