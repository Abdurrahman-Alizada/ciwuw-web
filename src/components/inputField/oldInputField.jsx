import { useState } from "react";
import { FaEyeSlash, FaEye } from "react-icons/fa";

const OldInput = (props) => {
  const passwordField =
    props.valueType === "Password" || props.valueType === "PasswordConfirm";

  const [isVisible, setVisible] = useState(false);

  const revealPassword = () => {
    setVisible((prev) => !prev);
  };

  return (
    <>
      <div className="input-group mb-3 d-flex flex-column">
        {props.label && (
          <label className="mb-2">
            <small>
              {props.label}
              {props.required ? " *" : null}
            </small>
          </label>
        )}
        <div
          className={`input-group position-relative ${
            props.validField === false && props.showErrors ? "is-invalid" : ""
          }`}
        >
          <input
            onChange={(e) => {
              props.onChange &&
                props.onChange({
                  value: e.target.value,
                  valueType: props.valueType,
                });
            }}
            onBlur={(e) => {
              props.onBlur &&
                props.onBlur({
                  value: e.target.value,
                  valueType: props.valueType,
                });
            }}
            type={isVisible === true ? "text" : props.type}
            className={`form-control ${
              props.validField === false && props.showErrors ? "is-invalid" : ""
            }`}
            placeholder={props.placeholder}
            aria-label={props.label}
            aria-describedby="basic-addon1"
          />
          {passwordField && (
            <div className="input-group-text" onClick={() => revealPassword()}>
              {isVisible ? <FaEyeSlash /> : <FaEye />}
            </div>
          )}
        </div>
        {props.validationMessage && props.showErrors && (
          <div className="invalid-feedback">{props.validationMessage}</div>
        )}
      </div>
    </>
  );
};

export default OldInput;
