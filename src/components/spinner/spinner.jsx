import React from "react";
import { FaSpinner } from "react-icons/fa";
import "@/assets/css/spinner.css";

const Spinner = () => {
  return (
    <div className="spinner-overlay">
      <div className="spinner">
        <div className="loader"></div>
      </div>
    </div>
  );
};

export default Spinner;
