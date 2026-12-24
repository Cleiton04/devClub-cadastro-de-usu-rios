import styled from "styled-components";

export const Button = styled.button`

border: none;
border: ${props => props.theme === 'primary' ? 'none' : '1px solid #cfc3c3'};
background:${ props => props.theme === 'primary' ? 'linear-gradient(180deg,#FE7E5D 0%,#FF6378 100%)' : 'transparent'};
font-family: 16px;
color: #fff;
padding: 16px 32px;
width: fit-content;
cursor: pointer;
border-radius: 30px;

&:hover{
opacity: 0.8;
background: ${props=>props.theme ==='primary' ? 'linear-gradient(180deg,#FE7E5D 0%,#FF6378 100%)' : '#fff'};
color: ${props => props.theme ==='primary' ? '#fff' : '#110404 '  };
font-weight: ${props =>props.theme ==='primary' ? 'bold' : 'bold'};
}

&:active{
opacity: 0.5;

}



`