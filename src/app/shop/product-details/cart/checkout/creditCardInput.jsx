import React from "react";
import { Form } from "react-bootstrap";

const CreditCardInput = ({ register, errors }) => {
  const validateCardNumber = (value) => {
    let cardType = "";

    // Remove non-numeric characters and spaces
    const cardNumber = value.replace(/\D/g, "");

    // Validate card number length
    if (cardNumber.length !== 16) {
      return "Credit card number must be 16 digits";
    }

    // Check card type
    if (/^4/.test(cardNumber)) {
      cardType = "Visa";
    } else if (/^5[1-5]/.test(cardNumber)) {
      cardType = "MasterCard";
    } else if (/^3[47]/.test(cardNumber)) {
      cardType = "American Express";
    } else if (/^6(?:011|5)/.test(cardNumber)) {
      cardType = "Discover";
    } else {
      return "Unsupported card type";
    }

    // If everything is okay, return null
    return null;
  };

  return (
    <Form.Group controlId="cardNumber">
      <Form.Control
        type="text"
        maxLength={19}
        {...register("cardNumber", {
          required: "Credit card number is required",
          validate: validateCardNumber,
        })}
        placeholder="Enter your credit card number"
        onChange={(e) => {
          const value = e.target.value
            .replace(/\D/g, "")
            .replace(/(\d{4})/g, "$1 ")
            .trim();
          e.target.value = value;
        }}
        isInvalid={errors.cardNumber}
      />
      {errors.cardNumber && (
        <Form.Control.Feedback type="invalid">
          Invalid Card number
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
};

export default CreditCardInput;
