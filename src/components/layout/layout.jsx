import { Container } from "react-bootstrap";
import { connect } from "react-redux";
import dynamic from "next/dynamic";

import { contactUsReduxConstants, homeReduxConstants } from "@/lib/constants";

const NavbarComponent = dynamic(() => import("../navbar/navbar"), {
  ssr: false,
});
const Footer = dynamic(() => import("../footer/footer"), {
  ssr: false,
});
const Spinner = dynamic(() => import("../spinner/spinner"), {
  ssr: false,
});

const { GET_PRODUCT_BY_CATEGORY_ID } = homeReduxConstants;
const { CONTACT_US } = contactUsReduxConstants;

const Layout = ({ children, spinnerActions }) => {
  const isSpinnerRunning = (key) => {
    return spinnerActions.includes(key);
  };

  return (
    <>
      <Container fluid className="navbar-container h-screen overflow-auto px-0">
        {(isSpinnerRunning(GET_PRODUCT_BY_CATEGORY_ID) ||
          isSpinnerRunning(CONTACT_US)) && <Spinner />}
        <NavbarComponent />
        {children}
        <Footer />
      </Container>
    </>
  );
};
const mapStateToProps = (state) => ({
  spinnerActions: state.systemReducer.spinnerActions,
});
export default connect(mapStateToProps, null)(Layout);
