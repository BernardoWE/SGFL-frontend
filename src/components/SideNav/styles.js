import styled from "styled-components"
import { Link } from "react-router-dom"

export const Container = styled.nav`

    display: flex;
    width: 100%;
    height: 100vh;
    flex-direction: column;
    background-color: ${props => props.theme.darkGreen};
    img{
        width: 60%;
        margin: 40px auto;
    }
`
export const NavLinkContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    
    /* justify-content: center; */
   
`
export const NavLink = styled(Link)`
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    text-decoration: none;
    color: ${props => props.$isActive ? props.theme.darkGreen : props.theme.white};
    background-color: ${props=> props.$isActive ? props.theme.lighterGreen : 'transparent'};
    margin: 5px;
    border-radius: 5px;
    /* font-size: 20px; */
    
    &:hover{
        background-color: ${props=> props.$isActive ? props.theme.lighterGreen : props.theme.secondDeepGreen};
        color: ${props => props.$isActive ?  props.theme.darkGreen : props.theme.white};
       
    }
`
export const Footer = styled.footer`
    width: 100%;
    margin-top: auto;
    margin-bottom: 50px;
`
export const Logo = styled.h1`
    margin: 50px auto;
    text-align: center;
    display: flex;
    align-items: center;
    gap: 10px;
    border-bottom: 1px solid #ffffff23;
    padding-block: 50px;
    width: 80%;
    color: ${props => props.theme.white};
`