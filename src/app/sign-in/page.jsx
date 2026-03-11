"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import {
  Col,
  Container,
  FloatingLabel,
  Form,
  Row,
  Spinner,
} from "react-bootstrap";
import { signIn, signOut, useSession } from "next-auth/react";

import ciwuwLogo from "@/assets/Images/CIWUW-lg.jpg";
import { connect } from "react-redux";
import { useForm } from "react-hook-form";
import { loginActions } from "@/lib/redux/actions";
import { loginReduxConstant } from "@/lib/constants";
import { useRouter } from "next/navigation";
import { encryptObj } from "@/lib/encryption/encryption";

const SingIn = (props) => {
  const { loginUser, spinnerActions, user, registerUser } = props;
  const { data: session, status } = useSession();
  const router = useRouter();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const isSpinnerRunning = () => {
    return (
      spinnerActions.includes(loginReduxConstant.LOGIN_USER) ||
      status === "loading"
    );
  };

  const onSubmit = (data) => {
    //TO DO: Comment After Client Review
    // loginUser(data, () => {
    //   reset();
    //   router.push("/");
    // });
    router.push("/");
  };

  useEffect(() => {
    if (session) {
      const userData = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        accessToken: session.accessToken,
      };

      console.log(userData);
      encryptObj("payload", userData);
      // if(userData.accessToken){
      //   router.push("/")
      // }
    }
  }, [session]);

  return (
    <Container className="login-background-color vh-100" fluid>
      <Row className="bg-white-500 g-1 p-3 my-auto h-100">
        <Col
          md={6}
          lg={5}
          className=" bg-white rounded-2xl shadow-md p-md-5 p-3 my-auto"
        >
          <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex justify-center">
              <Image src={ciwuwLogo} width={200} height={50} alt="logo" />
            </div>
            <h3 className="py-2 text-3xl">Sign in</h3>
            <div className="flex fw-medium py-2">
              <p>New User?</p>
              <Link
                href="/sign-up"
                className="text-decoration-none text-blue-500 px-2"
              >
                Create Account
              </Link>
            </div>
            <FloatingLabel
              className="mb-2"
              label="Email address"
              controlId="floatingInput"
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
            <FloatingLabel
              label="Password"
              className="mb-2"
              controlId="floatingPassword"
            >
              <Form.Control
                type="password"
                placeholder="Password"
                {...register("password", {
                  required: true,
                })}
                isInvalid={errors.password}
              />
            </FloatingLabel>

            <div className="flex items-center py-2 justify-between">
              <Link href="/" className="text-blue-500">
                visit without login
              </Link>
              <button
                className="text-white green-background-color btn-success px-5 py-2.5 rounded fw-medium flex items-center justify-center"
                type="submit"
                disabled={isSpinnerRunning()}
              >
                Sign in{" "}
                {isSpinnerRunning() && <Spinner className="mx-2" size="sm" />}
              </button>
            </div>
            <div className="flex justify-center align-items-center py-2">
              <div className="border-bottom w-100" />
              <p className="text-center fs-5 px-2 my-1">Or</p>
              <div className="border-bottom w-100" />
            </div>
          </Form>
          <div className="flex">
            <button
              className="border rounded flex justify-center align-items-center p-2.5 w-100 me-1"
              onClick={() => signIn("google")}
              type="button"
            >
              <FcGoogle size={20} className="me-2" />
              <span className="fw-medium">Google</span>
            </button>
            <button
              className="border rounded flex justify-center align-items-center p-2.5 w-100"
              type="button"
              onClick={() => signIn("facebook")}
            >
              <FaFacebook size={20} className="me-2" color="blue" />
              <span className="fw-medium">Facebook</span>
            </button>
          </div>
          <div className="pt-3">
            <small>
              Protected by reCAPTCHA and subject to the{" "}
              <Link className="text-decoration-none green-text-color" href="#">
                CIWUW Privacy Policy and Terms of Service.
              </Link>
            </small>
          </div>
        </Col>
        <Col
          md={6}
          lg={7}
          className="d-md-block d-none flex justify-center align-items-center text-white my-auto"
        >
          <div className="p-5">
            <h5 className="pb-3 px-5">CIWUW</h5>
            <h4 className="px-5 text-3xl">Welcome</h4>
            <p className="fw-light px-5 w-75">
              "To your one-stop destination for all things fashion. Explore our
              collection of wear and let us inspire your next stylish
              adventure."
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
  loginUser: (body, funcExecuteOnSuccess) =>
    dispatch(loginActions.loginUser(body, funcExecuteOnSuccess)),
  registerUser: (body, funcExecuteOnSuccess) =>
    dispatch(loginActions.registerUser(body, funcExecuteOnSuccess)),
});

export default connect(mapStateToProps, mapDispatchToProps)(SingIn);
