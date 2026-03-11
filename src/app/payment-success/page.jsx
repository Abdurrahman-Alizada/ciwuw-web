import Link from "next/link";
import React from "react";
import { Container } from "react-bootstrap";

const PaymentSuccess = () => {
  return (
    <Container className="w-full h-screen flex items-center justify-center">
      <div className="md:w-3/6 p-5 my-auto border bg-slate-500 text-white rounded">
        <h1 className="text-2xl font-bold">Payment Confirmation</h1>
        <h6 className="text-lg font-semibold pt-3">
          Thank you for your purchase!
        </h6>
        <p className="pt-3 font-normal">
          Your payment has been successfully processed. Your order is now
          confirmed and will be prepared for shipment shortly.
        </p>
        <p className="pt-3">
          You will receive a confirmation email with your order details and a
          tracking number once your order has been shipped.
        </p>
        <h6 className=" font-semibold pt-3">Need Assistance?</h6>
        <p className="pt-3">
          If you have any questions or need further assistance, please feel free
          to contact our customer support team at help@ciwuw.com or call us at
          +1-243-446-4344.
        </p>
        <p className="pt-3">Thank you for shopping with us!</p>

        <p className="pt-3 font-bold">CIWUW</p>
        <Link href="/" className="pt-3">
          Go to home page
        </Link>
      </div>
    </Container>
  );
};

export default PaymentSuccess;
