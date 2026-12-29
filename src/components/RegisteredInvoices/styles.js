
import styled from "styled-components"
import Select from 'react-select'
export const ContainerNotasCadastrada = styled.section`
    display: flex;
    flex-direction: column;
    gap: 20px;
`
export const CardNotaCadastrada = styled.div`
    background-color: #fff;
    border: 1px solid ${props => props.theme.borderBlack};
    border-collapse: collapse;
    border-radius: 10px;
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    p, h2{
        margin: 0;
    }
    div:nth-child(2){
        display: flex;
        gap: 5px;
    }
    textarea{
        
        /* grid-area: textarea; */
    }
`
export const ObservationText = styled.div`
    
    --sb-track-color: #fdfeff;
    --sb-thumb-color: #1969b4de;
    --sb-size: 12px;

    &::-webkit-scrollbar {
    width: var(--sb-size);
    }

    &::-webkit-scrollbar-track {
    background: var(--sb-track-color);
    border-radius: 10px;
    }

    &::-webkit-scrollbar-thumb {
    background: var(--sb-thumb-color);
    border-radius: 10px;
    }

    @supports not selector(::-webkit-scrollbar) {
    & {
        scrollbar-color: var(--sb-thumb-color)
                        var(--sb-track-color);
    }
    }
    grid-area: ObservationText;
    display: flex;
    flex-direction: column;
    border: 1px solid ${props => props.theme.borderBlack};
    /* background-color: #2cc6ec13; */
    background-color: ${props => props.theme.lightBlue};
    border-radius: 10px;
    padding: 10px;
    min-height: 100px;
    max-height: 300px;
    overflow-y: auto;
`
export const InformationNota = styled.div`
    display: flex;
    flex-wrap: wrap;
    
`
export const GridInputs = styled.div`
    display: grid;
    gap: 10px;
    grid-template-columns: repeat(2, 1fr);
    grid-template-areas: 
    "ObservationText ObservationText"
    "ObservationText ObservationText"
    "SelectNotas DeleteButton"
    
    ;
    /* grid-template-columns: 1fr; */
`
export const SelectNotas = styled(Select)`
    /* width: 50%; */
    grid-area: SelectNotas;
`
export const DeleteButton = styled.button`
    outline: none;
    border: 1px solid ${props => props.theme.borderBlack};
    background-color: #fff;
    color: #f01;
    padding: 10px;
    grid-area: DeleteButton;
    border-radius: 10px;
    cursor: pointer;
    &:hover{
        background-color: rgba(255, 0, 17, 0.12);
    }
`
export const EditButton = styled.button`
    width: fit-content;
    border-radius: 10px;
    border: none;
    cursor: pointer;
`