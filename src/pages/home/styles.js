import styled from "styled-components";



export const MainDiv = styled.div`
   
`
export const SectionContainer = styled.section`
    width: 100%;
`
export const Container = styled.div`
    min-height: 100vh;
     /* margin: 0 auto; */
    /* padding: 40px 20px; */
    /* max-width: 1200px; */
    width: 100%; 
    position: relative;
`
export const Header = styled.header`
    background-color: ${props => props.theme.white};
    border-bottom: 1px solid #00000023;
    padding:20px;
    /* line-height: 5px; */
    display: flex;
    gap: 20px;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 1000;
    span{
        background-color: #2c64ff;
        padding: 10px 10px;
        border-radius: 40%;
        color: #fff;
        font-weight: 900;
    }
`
export const Page = styled.div`
    background-color: ${props => props.theme.grayishWhite};
    min-height: 100vh;
    /* width: 100%; */
    /* padding-inline: 20px; */
    /* padding-top: 20px; */
    margin: 0 auto;
    padding: 40px 80px;
    width: 100%;
`
export const Resume = styled.section`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 10px;
    margin-bottom: 20px;
`
export const ResumeHeader = styled.div`
    display: flex;
    justify-content: space-between;
    margin: 50px auto;
    .overview{
        h2{
            color: ${props => props.theme.darkGreen};
            font-weight: 900;
            font-size: 2em;
        }
        p{
            color: ${props => props.theme.lightGreen};
            font-size: .7em;
        }
    }
    .divButtons{
        display: flex;
        flex-direction: column;
        gap: 10px;
    }
    button{
        background-color: ${props => props.theme.darkGreen};
        color: ${props => props.theme.white};
        border: none;
        padding: 10px 20px;
        border-radius: 10px;
        width: 100%;
        height: 50%;
        display: flex;
        align-items: center;
        gap: 5px;
        cursor: pointer;
        &:hover{
             background-color: ${props => props.theme.secondDeepGreen}; 
        }
        &:active{
        transform: translateY(2px);
    }
    }
`
export const ResumeCard = styled.div`
    background-color: #fff;
    border: 1px solid ${props => props.theme.borderBlack};
    border-collapse: collapse;
    border-radius: 10px;
    padding: 25px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    cursor: pointer;
    .delivered{
        background-color: ${props => props.theme.darkGreen};
    }
    h2{
        font-size: 1em;
        font-weight: 700;
    }
    .resumeCardDiv{
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    p{
        /* line-height: 0; */
        color: #110f0f;
        font-size: 3em;
        font-weight: bolder;
    }
    transition: box-shadow ease-in .2s;
    &:hover{
       /* -webkit-box-shadow: 0px 0px 15px 1px rgba(0,0,0,0.53);  */
        box-shadow: 0px 2px 20px -10px rgba(0,0,0,0.33);
        border: 1px solid ${props => props.theme.secondDeepGreen};
        transform: translateY(-2px);
    }

`
export const SpanResumeCard = styled.span`
    /* background-color: ${({ $status }) => {
    if ($status === "pending") return "#f0e4c4";
    if ($status === "delivereD") return "#98c7d683";
    if ($status === "paid") return "#acd698a2";
    if ($status === "cancelled") return "#d69c9870";
  }}; */
    padding-inline: 10px;
    width: fit-content;
    font-size: .7em;

`
export const Input = styled.input`
    border: 1px solid ${props => props.theme.borderBlack};
    /* background-color: #2cc6ec13; */
    background-color: ${props => props.theme.lightBlue};
    border-radius: 10px;
    padding: 10px;
`
export const Priorities = styled.section`

`
export const PrioritiesContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: ${props => props.theme.lighterGreen};
    border-radius: 10px;
    padding: 30px;
    margin-bottom: 20px;
    
    a{
        text-decoration: none;
        color: ${props => props.theme.darkGreen};
        font-weight: 700;
        font-size: .8em;
    }
    h2{
        font-size: 1em;
        color: ${props => props.theme.darkGreen};
        font-weight: 700;
    }
    p{
        font-size: .8em;
    }
    div{
        width: 50%;
    }
`

export const BackToTop = styled.button`
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 1000;
    border: none;
    background-color: ${props => props.theme.darkGreen};
    color: ${props => props.theme.white};
    border-radius: 10px;
    padding: 10px;
    cursor: pointer;
    &:active{
        transform: scale(0.98);
    }
`;

