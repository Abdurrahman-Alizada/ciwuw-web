"use client";
import React, { useEffect } from "react";
import { Container } from "react-bootstrap";
import Layout from "../../components/layout/layout";
import { getItemFromLocalStorage } from "@/lib/utils";
import { redirect } from "next/navigation";

const Orders = () => {
  const payload = getItemFromLocalStorage("payload");
  useEffect(() => {
    if (payload) {
    } else {
      redirect("/sign-in");
    }
  }, [payload]);
  return (
    <Layout>
      <Container>Orders Page</Container>
    </Layout>
  );
};

export default Orders;
