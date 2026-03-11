"use client";
import React from "react";
import Image from "next/image";
import { Col, Container, Row } from "react-bootstrap";

import Layout from "@/components/layout/layout";
import aboutUsGif from "@/assets/Images/about-us.gif";
import menColImage from "@/assets/Images/mens-col-image2.png";
import maskImage1 from "@/assets/Images/imageMask2.png";
import maskImage2 from "@/assets/Images/imageMask3 (2).png";
import maskImage3 from "@/assets/Images/imageMask@2x.png";

import MainHeading from "@/components/mainHeading/mainHeading";

const mainHeadingContent = {
  title: "About Us",
  style: {
    background: `transparent url('${aboutUsGif.src}') no-repeat padding-box`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  description:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
};

const AboutUs = () => {
  return (
    <Layout>
      <MainHeading
        title={mainHeadingContent.title}
        style={mainHeadingContent.style}
        description={mainHeadingContent.description}
      />
      <Container className="py-5 flex flex-col space-y-5 items-center justify-center">
        <Row>
          <Col md={6} xs={12}>
            <div className="flex items-end justify-end p-0">
              <Image
                src={menColImage}
                width={450}
                height={"auto"}
                alt="Image"
              />
            </div>
          </Col>
          <Col md={6} xs={12} className="md:space-y-3 space-y-3 my-2">
            <h5 className="text-slate-500">LOREM IPSUM</h5>
            <h3 className="green-text-color fw-bold md:w-3/4">
              About Our Clothes Fashion collection
            </h3>
            <div>
              <p className="lg:w-3/5 text-xl text-slate-500 leading-loose ">
                We are always aiming to exceed customer expectations and provide
                creative solutions to meet any kind of demand. Keeping up with
                the emerging trends, market needs and combining them with.
              </p>
            </div>
          </Col>
        </Row>
        <div className="md:flex block justify-center items-strech g-1 md:space-x-2 md:space-y-0 space-y-2 space-x-0">
          <div className="space-y-2">
            <Row>
              <Col className="p-0">
                <div className="flex flex-col justify-end items-end gap-2">
                  <Image
                    src={maskImage1}
                    width={380}
                    height="auto"
                    alt="Image"
                    className="mt-0 h-50"
                  />
                  <Image
                    src={maskImage2}
                    width={380}
                    height="auto"
                    alt="Image"
                    className="h-50"
                  />
                </div>
              </Col>
              <Col md={7} xs={12}>
                <div>
                  <Image
                    src={maskImage3}
                    width={560}
                    height="auto"
                    alt="Image"
                    className="h-100"
                  />
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </Container>
      <Container
        fluid
        className="bg-white flex items-center justify-center h-2/5"
      >
        <div className="lg:w-3/5 md:4/5 text-center">
          <h2 className="font-semibold text-3xl pb-3">History About Us</h2>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>
        </div>
      </Container>
    </Layout>
  );
};

export default AboutUs;
