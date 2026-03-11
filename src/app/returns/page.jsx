"use client";
import React, { useEffect } from "react";
import Layout from "../../components/layout/layout";
import { Container } from "react-bootstrap";
import { getItemFromLocalStorage } from "@/lib/utils";

const Return = () => {
  const payload = getItemFromLocalStorage("payload");
  useEffect(() => {
    if (payload) {
    } else {
      redirect("/sign-in");
    }
  }, [payload]);

  return (
    <Layout>
      <Container>Return Page</Container>
    </Layout>
  );
};

export default Return;
