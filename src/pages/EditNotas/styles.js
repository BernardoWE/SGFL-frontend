import styled from "styled-components";
import Select from 'react-select'

export const AddNota = styled.section`
    background-color: ${props => props.theme.lightBlue};
    border: 1px solid ${props => props.theme.borderBlack};
    border-collapse: collapse;
    min-height: 100vh;
    padding: 40px 80px;
    margin: 0px auto;
    width: 100%;
    /* display: flex; */
    /* flex-direction: column; */
    
    form{
        background-color: ${props => props.theme.white};
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 20px;
        width: 100%;
        border: 1px solid ${props => props.theme.borderBlack};
        border-radius: 10px;
        padding: 25px;
    }
    
`
export const InputWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    label{
        font-weight: bolder;
    }

`
export const Input = styled.input`
    border: 1px solid ${props => props.theme.borderBlack};
    /* background-color: #2cc6ec13; */
    background-color: ${props => props.theme.lightBlue};
    border-radius: 10px;
    padding: 10px;
`
export const Button = styled.button`
    background-color: ${props => props.theme.blue};
    color: #fff;
    font-weight: bolder;
    border: none;
    border-radius: 10px;
    width: 100%;
    margin-top: 10px;
    padding: 10px;
    cursor: pointer;
    &:hover{
        opacity: .9;
    }
`
export const SelectCompanies = styled(Select)`
    
`
export const SpanErrorMessage = styled.span`
    color: #ff0101;
`
export const TextArea = styled.textarea`
  width: 100%;
  min-height: 150px;
  padding: 12px;
  resize: none;
    border: 1px solid ${props => props.theme.borderBlack};
    /* background-color: #2cc6ec13; */
    background-color: ${props => props.theme.lightBlue};
    border-radius: 10px;
    padding: 10px;
`;