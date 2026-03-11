"use client";
import React from "react";
import Layout from "@/components/layout/layout";
import contactGif from "@/assets/Images/contact-gif.gif";
import MainHeading from "@/components/mainHeading/mainHeading";
import { Col, Container, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";

const mainHeadingContent = {
  title: "Contact",
  style: {
    background: `transparent url('${contactGif.src}') no-repeat padding-box`,
    backgroundSize: "cover",
    backgroundPosition: "top",
  },
  description:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
};

const Contact = ({ contactUs }) => {
  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    // contactUs(data, reset);
  };

  return (
    <Layout>
      <MainHeading
        style={mainHeadingContent.style}
        title={mainHeadingContent.title}
        description={mainHeadingContent.description}
      />

      <Container className="py-4">
        <h1 className="font-extrabold md:text-6xl text-5xl">
          149 OceanThemes St, Broughton Rd London, England
        </h1>
        <div className="flex md:flex-row flex-col items-center md:gap-4 gap-1 text-3xl font-light py-3">
          <p>info.consultax@gmail.com</p>
          <p>+911 0113 0114</p>
        </div>
      </Container>
      <Container>
        <h1 className="text-4xl font-bold">CONTACT US</h1>
        <h3 className="text-2xl font-bold py-2">How can we help</h3>
      </Container>
      <Container>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row className="g-3 py-3">
            <Col md={6}>
              <Form.Group>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Email"
                  className={`h-12`}
                  {...register("email", {
                    required: true,
                  })}
                  isInvalid={errors.email}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Control
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  className={`h-12`}
                  {...register("subject", {
                    required: true,
                  })}
                  isInvalid={errors.subject}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Control
                  type="tel"
                  name="phoneNumber"
                  placeholder="Phone Number"
                  className={`h-12`}
                  {...register("phoneNumber", {
                    required: {
                      value: true,
                      message: "Phone must have 11 digits",
                    },
                    maxLength: 11,
                    minLength: 11,
                  })}
                  isInvalid={errors.phoneNumber}
                />
                <Form.Text className="text-red-500 text-small">
                  {errors.phoneNumber && "Phone number must have 11 digits"}
                </Form.Text>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Control
                  type="text"
                  name="company"
                  placeholder="Company"
                  className={`h-12`}
                  {...register("company", {
                    required: true,
                  })}
                  isInvalid={errors.company}
                />
              </Form.Group>
            </Col>
            <Col xs={12}>
              <Form.Group>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="message"
                  placeholder="Message"
                  {...register("message", {
                    required: true,
                  })}
                  isInvalid={errors.message}
                />
              </Form.Group>
            </Col>
            <Col xs={12}>
              <button
                className="green-background-color w-fit px-4 h-14 border-0 rounded text-white"
                type="submit"
              >
                CONTACT NOW
              </button>
            </Col>
          </Row>
        </Form>
      </Container>
    </Layout>
  );
};

// export const mapDispatchToProps = (dispatch) => ({
//   contactUs: (data, funcExecuteOnSuccess) =>
//     dispatch(contactUsActions.contactUs(data, funcExecuteOnSuccess)),
// });

export default Contact;
