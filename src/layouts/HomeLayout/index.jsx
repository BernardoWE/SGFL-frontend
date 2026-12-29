import { Outlet } from "react-router-dom";
import { SideNav } from "../../components/SideNav";
import { Container } from "./styles";

export function HomeLayout() {
    // const { admin: isAdmin } = JSON.parse(
    //     localStorage.getItem('devburguer:userData')
    // )

    return (
        <Container>
            <SideNav />
            <main id="main-content">
                <section>
                    <Outlet></Outlet>
                </section>
            </main>
        </Container>
    )

}