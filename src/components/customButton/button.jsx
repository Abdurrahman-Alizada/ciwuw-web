import React from "react";

const Button = ({ name, type }) => {
  return (
    <button
      className="bg-black text-white w-80 py-3 font-semibold my-3"
      type={type}
    >
      {name}
    </button>
  );
};

export default Button;
