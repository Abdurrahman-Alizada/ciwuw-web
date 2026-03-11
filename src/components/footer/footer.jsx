import React from "react";
import { Col, Container, Row } from "react-bootstrap";

import systemLogo from "@/assets/Images/CIWUW-lg.png";
import Image from "next/image";
import {
  FaCopyright,
  FaFacebook,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaRegCopyright,
  FaTwitter,
} from "react-icons/fa";
import Link from "next/link";

const Footer = () => {
  return (
    <Container>
      <Row className="flex items-top py-4">
        <Col lg={6} sm={12}>
          <Row>
            <Col className="pt-5">
              <h4 className="fw-bold green-text-color m-0 pb-3">COMPANY</h4>
              <ul className="list-none p-0 m-0 space-y-4">
                <li>
                  <h5 className="text-gray-800">Profile</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">About Us</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Contact</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Address</h5>
                </li>
              </ul>
            </Col>
            <Col className="pt-5">
              <h4 className="fw-bold green-text-color m-0 pb-3">COMMUNITY</h4>
              <ul className="list-none p-0 m-0 space-y-4">
                <li>
                  <h5 className="text-gray-800">Facebook</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Twitter</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Instagram</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Linkedin</h5>
                </li>
              </ul>
            </Col>
          </Row>
        </Col>
        <Col lg={6} sm={12}>
          <Row>
            <Col className="pt-5">
              <h4 className="fw-bold green-text-color m-0 pb-3">RETURNS</h4>
              <ul className="list-none p-0 m-0 space-y-4">
                <li>
                  <h5 className="text-gray-800">FAQ's</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Size Guide</h5>
                </li>
                <li>
                  <h5 className="text-gray-800">Contact Us</h5>
                </li>
              </ul>
            </Col>
            <Col>
              <Image
                src={systemLogo}
                alt="system logo"
                width={150}
                height="auto"
              />
              <p className="text-gray-800 fw-lighter">
                Street addresses: 445 Mount Eden Road, Mount Eden, Auckland -
                Postcodes: 5022
              </p>
              <div className="flex items-center justify-start space-x-4">
                <Link href={"https://www.facebook.com/"} target="_blank">
                  <div className="green-background-color p-2 rounded-full hover:scale-105">
                    <FaFacebookF color="white" size={15} />
                  </div>
                </Link>
                <Link href={"https://www.instagram.com"} target="_blank">
                  <div className="green-background-color p-2 rounded-full hover:scale-105">
                    <FaInstagram color="white" size={15} />
                  </div>
                </Link>
                <Link href={"https://www.linkedin.com"} target="_blank">
                  <div className="green-background-color p-2 rounded-full hover:scale-105">
                    <FaLinkedinIn color="white" size={15} />
                  </div>
                </Link>
                <Link href={"https://www.twitter.com"} target="_blank">
                  <div className="green-background-color p-2 rounded-full hover:scale-105">
                    <FaTwitter color="white" size={15} />
                  </div>
                </Link>
              </div>
            </Col>
          </Row>
        </Col>
      </Row>
      <hr />
      <div className="flex justify-end items-center py-4">
        <h6 className="fw-semibold text-black flex items-center">
          Copyright <FaRegCopyright className="mx-1 fw-lighter" size={13} />{" "}
          CIWUW
        </h6>
      </div>
    </Container>
  );
};

export default Footer;
