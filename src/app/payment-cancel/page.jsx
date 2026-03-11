import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { Container } from "react-bootstrap";

const PaymentCanel = () => {
  const router = useRouter();

  return (
    <Container className="w-full h-screen flex items-center justify-center">
      <div className="md:w-3/6 p-5 my-auto border bg-red-500 text-white rounded">
        <h1 className="text-2xl font-bold">Payment Unsuccessful</h1>
        <h6 className="text-lg font-semibold pt-3">
          We're sorry, but your payment could not be processed.
        </h6>
        <p className="pt-3 font-normal">
          Unfortunately, we were unable to complete your payment. Please try
          again
        </p>

        <h6 className=" font-semibold pt-3">Need Assistance?</h6>
        <p className="pt-3">
          If you have any questions or need further assistance, please feel free
          to contact our customer support team at help@ciwuw.com or call us at
          +1-243-446-4344.
        </p>
        <p className="pt-3">
          We apologize for the inconvenience and appreciate your understanding.
        </p>

        <p className="pt-3 font-bold">CIWUW</p>

        <Link href="/" className="pt-3">Go to home page</Link>
      </div>
    </Container>
  );
};

export default PaymentCanel;
