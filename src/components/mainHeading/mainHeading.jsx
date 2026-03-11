import React from "react";
import { Container } from "react-bootstrap";

const MainHeading = ({ title, style, description }) => {
  return (
    <Container
      fluid
      className={`h-5/6 text-white px-0  flex items-center`}
      style={{ ...style }}
    >
      <Container className="flex justify-center w-100 h-100 items-center">
        <div className="text-center md:w-3/5">
          <h1 className="text-5xl leading-2 fw-bolder pb-3">{title}</h1>
          <p className="fw-light">{description}</p>
        </div>
      </Container>
    </Container>
  );
};

export default MainHeading;
