import React from "react";
import { FooterPage } from "./styles";
import Quote from "/src/components/ui/quote/quote";

export default function Footer({...props}){
    return (
    <FooterPage>
        <Quote quote={"Ибу ибуди - хуйдао муди"} author={"Мао Цзэдун"} />
    </FooterPage>
    )
}