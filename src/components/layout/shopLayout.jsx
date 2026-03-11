import { Container } from "react-bootstrap";

import Footer from "../footer/footer";
import NavbarComponent from "../navbar/navbar";
import RelatedProducts from "../relatedProducts/relatedProducts";

const ShopLayout = ({ children }) => {
  return (
    <>
      <Container fluid className="navbar-container h-screen overflow-auto px-0">
        <NavbarComponent />
        {children}
        <Footer />
      </Container>
    </>
  );
};
export default ShopLayout;
