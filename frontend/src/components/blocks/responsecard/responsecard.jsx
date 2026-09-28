import React, { useState, useEffect } from "react";
import { CopyToClipboard } from 'react-copy-to-clipboard';
import Images from "/src/components/blocks/images/images";
import { 
  StyledResponseCard,
  StyledCardHead,
  StyledAccount, 
  StyledCompany, 
  StyledAddress,
  StyledGPS, 
  StyledHeadInfo, 
  StyledInfo, 
  StyledHeadPhoto, 
  } from "./styles";

export default function ResponseCard ({company}) {
  const [isCopied, setIsCopied] = useState(false);
  const onCopyText = () => {
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1500);
  }

  const regGPS = /[5-6]\d[\.\,]\d+[\s\.\,]+[2-3]\d[\.\,]\d+/

  return (
    company.company_id && 
    <StyledResponseCard>
      <StyledCardHead>
        <StyledAccount>{company.company_id.split('#',1)[0]}</StyledAccount>
        <StyledCompany>{company.companyname}</StyledCompany>
        <StyledAddress>{company.address}</StyledAddress>
      </StyledCardHead>
      <StyledGPS>
        {
          company.latitude && company.longtitude && 
          <p>
            <a href={`yandexnavi://build_route_on_map?lat_to=${company.latitude}&lon_to=${company.longtitude}`}>GPS:</a>
            <span onClick={() => window.open(`https://yandex.ru/maps/?pt=${company.longtitude},${company.latitude}&z=17`)}>
              {company.latitude} {company.longtitude}
            </span>
            <CopyToClipboard text={`${company.latitude} ${company.longtitude}`} onCopy={onCopyText}>
              <button style={{'margin-left':'10px'}}>copyGPS</button>
            </CopyToClipboard>
            
          </p>
        }
      </StyledGPS>

      {
        company.operatorprompt && company.operatorprompt.length && 
        <StyledHeadInfo>
          Информация по объекту:
          {
            regGPS.exec(company.operatorprompt) &&
            <CopyToClipboard text={regGPS.exec(company.operatorprompt)[0]} onCopy={onCopyText}>
              <button style={{'margin-left':'10px'}}>copyGPS</button>
            </CopyToClipboard>
          }
        </StyledHeadInfo>  
      }
      {
        company.operatorprompt && company.operatorprompt.length &&
        <StyledInfo>
          {company.operatorprompt}
        </StyledInfo>
      }
      {
        company.photos && company.photos.length &&    
        <StyledHeadPhoto>Фотографии объекта:</StyledHeadPhoto>
      }
      {
        company.photos && company.photos.length &&
        <div style={{'grid-area': 'photos'}}> 
          <Images images={company.photos} />
        </div>
      }
      {
        company.pictures && company.pictures.length &&    
        <StyledHeadPhoto style={{'grid-area': 'head-pictures'}}>Фотографии раздела:</StyledHeadPhoto>
      }
      {
        company.pictures && company.pictures.length &&
        <div style={{'grid-area': 'pictures'}} >
          <Images images={company.pictures} />
        </div>
      }
    </StyledResponseCard>
  )
}