"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "react-phone-input-2/lib/style.css";
import { useRouter } from "next/navigation";
import PhoneInput from "react-phone-input-2";
import {
  Col,
  Container,
  FloatingLabel,
  Form,
  Row,
  Spinner,
} from "react-bootstrap";

import ciwuwLogo from "@/assets/Images/CIWUW-lg.jpg";
import "@/styles/sign-up.module.css";
import { Controller, useForm } from "react-hook-form";
import { connect } from "react-redux";
import { loginReduxConstant } from "@/lib/constants";
import { loginActions } from "@/lib/redux/actions";

const SignUp = ({ registerUser, spinnerActions }) => {
  const router = useRouter();

  const {
    reset,
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const isSpinnerRunning = () => {
    return spinnerActions.includes(loginReduxConstant.REGISTER_USER);
  };

  const onSubmit = (data) => {
    //TODO: Cemment for client review
    // registerUser(
    //   {
    //     ...data,
    //     userType: "customer",
    //     username: `${data.firstName} ${data.lastName}`,
    //   },
    //   () => {
    //     router.push("/", {});
    //   }
    // );
    router.push("/", {});
  };

  return (
    <Container className="login-background-color vh-100" fluid>
      <Row className="bg-white-500 g-1 p-3 my-auto h-100 overflow-y-auto">
        <Col
          md={6}
          lg={5}
          className=" bg-white rounded-2xl shadow-md py-md-3 px-md-4 p-3 "
        >
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex justify-center">
              <Image src={ciwuwLogo} width={150} height={20} alt="logo" />
            </div>
            <h3 className="pt-2">Sign up</h3>
            <div className="flex fw-medium pb-2">
              <p>Already have a CIWUW account?</p>
              <Link
                href="/sign-in"
                className="text-decoration-none text-blue-500 px-2"
                onClick={reset}
              >
                Sign in
              </Link>
            </div>
            <FloatingLabel
              controlId="floatingInput"
              label="Email address"
              className="mb-2"
            >
              <Form.Control
                type="email"
                placeholder="name@example.com"
                {...register("email", {
                  required: true,
                })}
                isInvalid={errors.email}
              />
            </FloatingLabel>
            <div className="flex">
              <FloatingLabel
                controlId="floatingFirstName"
                label="First name"
                className="mb-2 me-1 w-100"
              >
                <Form.Control
                  type="text"
                  placeholder="James"
                  {...register("firstName", {
                    required: true,
                  })}
                  isInvalid={errors.firstName}
                />
              </FloatingLabel>
              <FloatingLabel
                controlId="floatingLastName"
                label="Last name"
                className="mb-2 w-100"
              >
                <Form.Control
                  type="text"
                  placeholder="Smith"
                  {...register("lastName", {
                    required: true,
                  })}
                  isInvalid={errors.lastName}
                />
              </FloatingLabel>
            </div>
            <div>
              <Controller
                name="phone"
                control={control}
                rules={{ required: "Phone number is required" }}
                render={({ field }) => (
                  <PhoneInput
                    {...field}
                    inputProps={{
                      name: "phone",
                      required: true,
                    }}
                    inputClass={`w-100 py-4 fs-6 fw-medium rounded`}
                    country={"us"}
                    value={field.value}
                    onChange={(phone) => field.onChange(phone)}
                    className={`w-100 rounded ${
                      errors.phone?.message && "border-red-500"
                    }`}
                    defaultErrorMessage="Phone number is required"
                  />
                )}
              />
              <div>
                {errors.phone && (
                  <small className="text-red-500">{errors.phone.message}</small>
                )}
              </div>
              <small>Standard call, messaging or data rates may apply.</small>
            </div>
            <FloatingLabel
              controlId="floatingPassword"
              label="Password"
              className="my-2 w-100"
            >
              <Form.Control
                type="password"
                placeholder="password"
                {...register("password", {
                  required:
                    "Password must be at least 8 characters long and contain letters, numbers, and special characters",
                  pattern: {
                    value:
                      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
                    message:
                      "Password must be at least 8 characters long and contain letters, numbers, and special characters",
                  },
                })}
                isInvalid={errors.password}
              />
              {errors.password && (
                <small className="text-danger small">
                  {errors.password.message}
                </small>
              )}
            </FloatingLabel>
            <button
              className="text-white green-background-color btn-success px-5 py-2.5 rounded fw-medium w-100 my-2 flex items-center justify-center"
              type="submit"
              disabled={isSpinnerRunning()}
            >
              Sign up{" "}
              {isSpinnerRunning() && <Spinner size="sm" className="mx-2" />}
            </button>

            <div className="border-bottom pb-3">
              <Form.Check
                type="checkbox"
                id="terms-and-conditions"
                label=<small className="cursor-pointer">
                  By clicking Create account, I agree that I have read and
                  accepted the Terms of Use and Privacy Policy.
                </small>
                {...register("agreeToAgrement", {
                  required: true,
                })}
                isInvalid={errors.agreeToAgrement}
              />
            </div>

            <div className="pt-3">
              <small>
                Protected by reCAPTCHA and subject to the{" "}
                <Link
                  className="text-decoration-none green-text-color"
                  href="#"
                >
                  CIWUW Privacy Policy and Terms of Service.
                </Link>
              </small>
            </div>
          </Form>
        </Col>
        <Col
          md={6}
          lg={7}
          className="d-md-block d-none flex justify-center align-items-center text-white my-auto"
        >
          <div className="p-5">
            <h5 className="pb-3 px-5">CIWUW</h5>
            <h4 className="px-5">At our online store</h4>
            <p className="fw-light px-5 w-75">
              "We are passionate about empowering men and women through fashion.
              Explore our thoughtfully curated selection of wears and unleash
              your inner fashionista."
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
};
const mapStateToProps = (state) => ({
  user: state.loginReducer.user,
  spinnerActions: state.systemReducer.spinnerActions,
});
const mapDispatchToProps = (dispatch) => ({
  registerUser: (body) => dispatch(loginActions.registerUser(body)),
});

export default connect(mapStateToProps, mapDispatchToProps)(SignUp);
