"use client";
import Image from "next/image";
import { Col, Container, ListGroup, Row } from "react-bootstrap";

import Layout from "@/components/layout/layout";
import tattoFinderGif from "@/assets/Images/tatto-finder.gif";
import MainHeading from "@/components/mainHeading/mainHeading";
import tattoFinderView from "@/assets/Images/tatto-finder-system.png";

const listData = [
  "Show us the tattoo and we will show you perfect outfits",
  "Find the perfect outfit for your perfect tattoos",
  "Our revolutionary software that allows you to showcase your perfect tattoo through the power of fashion",
  "The most personalised way to shop for tattooed people",
  "We understand your love for tattoos which is why we've created the body map system for you",
  "Fashion clothing uniquely found for you",
  "Our body map system will save you time and effort",
  " Get in touch with the team at Call It What U Wanna today",
];

const mainHeadingContent = {
  title: "Tatto Finder",
  style: {
    background: `transparent url('${tattoFinderGif.src}') no-repeat padding-box`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  description:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
};

const TattooFinder = () => {
  return (
    <Layout>
      <MainHeading
        style={mainHeadingContent.style}
        title={mainHeadingContent.title}
        description={mainHeadingContent.description}
      />

      <Container className="py-5 content-center">
        <Row>
          <Col md={6} className="md:order-1 order-2">
            <h3 className="green-text-color fw-bold text-start text-3xl md:w-5/6 md:px-4 py-2">
              Our Customized clothing finder
            </h3>
            <ListGroup as="ul" className="space-y-2 py-4">
              {listData.map((listItem) => (
                <ListGroup.Item
                  as="li"
                  className="border-0 bg-transparent h5"
                  key={listItem}
                >
                  <Row className="items-start px-0">
                    <Col xs={1}>
                      <div className="p-2.5 bg-white rounded-full w-1 mt-1" />
                    </Col>
                    <Col xs={11}>{listItem}</Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
          <Col
            md={6}
            className="md:order-2 order-1 flex flex-col justify-between"
          >
            <Image
              src={tattoFinderView}
              width={600}
              height={"auto"}
              alt="tatto finder system"
              className="h-full"
            />
            <div className="pt-3 md:flex justify-center md:visible hidden">
              <button className="green-background-color p-4 rounded text-white h4 mx-auto">
                CUSTOMIZE TATTOOS
              </button>
            </div>
          </Col>
        </Row>
        <div className="pt-3 flex justify-center md:hidden">
          <button className="green-background-color p-4 rounded text-white h4 mx-auto">
            CUSTOMIZE TATTOOS
          </button>
        </div>
      </Container>
    </Layout>
  );
};

export default TattooFinder;
