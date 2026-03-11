import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Nav,
  Navbar,
  Image as BootstrapImage,
  NavDropdown,
} from "react-bootstrap";
import { FaCartPlus, FaUser } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";

import ciwuwLogo from "@/assets/Images/CIWUW-lg.png";
import mensColImage2 from "@/assets/Images/mens-col-image2.png";
import { connect } from "react-redux";
import { cartActions, logout } from "@/lib/redux/actions";
import { signOut } from "next-auth/react";

const routes = [
  { name: "HOME", path: "/" },
  { name: "TATTOO FINDER", path: "/tattoo-finder" },
  { name: "ABOUT US", path: "/about-us" },
];

// Render navlinks
const RenderLink = ({ name, path, secondPath, isActive }) => {
  return (
    <Link href={path} legacyBehavior shallow={true}>
      <p
        className={`text-decoration-none  cursor-pointer my-auto font-semibold ${
          (isActive(secondPath) || isActive(path)) && "green-text-color"
        } hover:green-text-color`}
      >
        {name}
      </p>
    </Link>
  );
};

const NavbarComponent = ({
  getAllCartItems,
  cartReducer: { cartItems },
  loginReducer: { user },
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [userData, setUserData] = useState({});

  // Check Current path
  const isActive = (href) => pathname === href;

  const renderSearchAndCart = () => {
    return (
      <div className="flex items-center md:justify-end justify-between gap-1 md:py-auto py-3">
        <button
          className="green-background-color p-3 rounded flex items-center text-white"
          onClick={() => {
            router.push("/shop/product-details/cart");
          }}
        >
          <FaCartPlus size={15} className="me-2" /> {cartItems.length}
          <span className="ps-2">Items</span>
        </button>

        <button
          className=" px-3 h-14 rounded flex items-center border border-black hover:bg-black hover:text-white"
          onClick={async (e) => {
            e.stopPropagation();
            if (userData?.email) {
              logout();
              await signOut();
            } else {
              router.push("/sign-in");
            }
          }}
        >
          <FaUser size={15} className="me-2" />
          <span className="ps-2 text-clip">
            {userData.username ? "Log out" : "Login"}
          </span>
        </button>
      </div>
    );
  };

  useEffect(() => {
    getAllCartItems();
  }, [getAllCartItems]);

  useEffect(() => {
    if (Object.keys(user || {}).length) {
      setUserData(user);
    }
  }, [user]);

  return (
    <Navbar expand="lg" className="navbar-container relative">
      <div className="container-fluid">
        <Navbar.Brand
          onClick={() => router.push("/")}
          className="cursor-pointer"
        >
          <Image src={ciwuwLogo} width={100} height={20} alt="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="md:px-auto px-3">
          <Nav className="lg:mx-auto lg:space-x-4 gap-3">
            {routes.map((route) => (
              <RenderLink
                key={route.name}
                name={route.name}
                path={route.path}
                isActive={isActive}
              />
            ))}

            <div className=" lg:flex flex-col items-center justify-center">
              <div className="flex items-center justify-between">
                <Link
                  href="/shop"
                  className={`flex items-center  font-semibold text-decoration-none hover:green-text-color relative ${
                    isActive("/shop") ? "green-text-color" : "text-dark"
                  }`}
                  shallow={true}
                >
                  SHOP
                </Link>
                <div>
                  {isOpen ? (
                    <MdKeyboardArrowUp
                      color="black"
                      className="cursor-pointer"
                      onClick={() => setIsOpen(false)}
                    />
                  ) : (
                    <MdKeyboardArrowDown
                      color="black"
                      className="cursor-pointer"
                      onClick={() => setIsOpen(true)}
                    />
                  )}
                </div>
              </div>
              <div
                className={`lg:absolute sm:static bg-white rounded top-24 lg:w-3/5 w-full p-4 shadow z-20 ${
                  isOpen ? "" : "hidden"
                }`}
              >
                <div className="lg:flex justify-around lg:space-y-0 space-y-4">
                  <div className="h-30 flex items-center justify-center">
                    <BootstrapImage
                      src={mensColImage2.src}
                      height="auto"
                      width={300}
                      alt="image"
                      fluid
                    />
                  </div>
                  <div>
                    <h6 className="fw-bold pb-2">Men&apos;s Dress</h6>
                    <div className="lg:space-y-4 space-y-2 text-start">
                      <div>Category 1</div>
                      <div>Category 2</div>
                      <div>Category 3</div>
                      <div>Category 4</div>
                      <div>Category 6</div>
                      <div>Category 6</div>
                    </div>
                  </div>
                  <div>
                    <h6 className="fw-bold pb-2">Women&apos;s Dress</h6>
                    <div className="lg:space-y-4 space-y-2 text-start">
                      <div>Category 1</div>
                      <div>Category 2</div>
                      <div>Category 3</div>
                      <div>Category 4</div>
                      <div>Category 6</div>
                      <div>Category 6</div>
                    </div>
                  </div>
                  <div>
                    <h6 className="fw-bold text-start pb-2">Sale</h6>
                    <div className="lg:space-y-4 space-y-2 text-start">
                      <div>Category 1</div>
                      <div>Category 2</div>
                      <div>Category 3</div>
                      <div>Category 4</div>
                      <div>Category 6</div>
                      <div>Category 6</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              legacyBehavior
              className="font-semibold"
              prefetch={false}
              shallow={true}
            >
              <p
                className={`fw-semibold cursor-pointer my-auto ${
                  isActive("/contact")
                    ? "green-text-color"
                    : "hover:green-text-color "
                }`}
              >
                CONTACT
              </p>
            </Link>
            {userData.email && (
              <NavDropdown
                title="ORDER'S"
                id="basic-nav-dropdown"
                className="font-semibold text-black"
              >
                <NavDropdown.Item>
                  <Link href="/orders">All Orders</Link>
                </NavDropdown.Item>
                <NavDropdown.Item>
                  <Link href="/returns">Returns</Link>
                </NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
          <div className="flex justify-end">
            <div>{renderSearchAndCart()}</div>
          </div>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
};

const mapStateToProps = (state) => ({
  cartReducer: state.cartReducer,
  loginReducer: state.loginReducer,
});

const mapDispatchToProps = (dispatch) => ({
  getAllCartItems: () => dispatch(cartActions.getAllCartItems()),
});

export default connect(mapStateToProps, mapDispatchToProps)(NavbarComponent);
