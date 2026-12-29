import { PackageIcon } from "@phosphor-icons/react";
import { Container, NavLink, NavLinkContainer, Logo } from "./styles";
import { navLinks } from "./navLinks";
import { useLocation } from "react-router-dom";

export function SideNav() {
  const { pathname } = useLocation();

  return (
    <Container>
      <Logo><PackageIcon /> notaflow.</Logo>
      <NavLinkContainer>
        {navLinks.map((link) => (
          <NavLink
            key={link.id}
            to={link.path}
            $isActive={pathname === link.path || (link.path === "/notas" && pathname.startsWith("/editar-nota"))}
          >
            {link.icon}
            <span>{link.label}</span>
          </NavLink>
        ))}
      </NavLinkContainer>
    </Container>
  );
}
