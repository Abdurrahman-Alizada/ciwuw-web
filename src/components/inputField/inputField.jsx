import React from "react";
import { Form } from "react-bootstrap";

const InputField = ({
  type,
  name,
  label,
  errors,
  message,
  register,
  required,
}) => {
  return (
    <div className="flex flex-col align-middle justify-between my-2">
      <Form.Group controlId={name}>
        <Form.Label className="mb-0">{label}</Form.Label>
        <Form.Control
          type={type}
          isInvalid={errors[name]}
          className={`h-10 rounded-0 ${errors[name] ? "is-Invalid":"border-black focus:border-black"}`}
          {...register(name, { required: required })}
        />
        <Form.Text>{message}</Form.Text>
      </Form.Group>
    </div>
  );
};

export default InputField;
