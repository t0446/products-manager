import React from "react";
import Display from "../../components/Display/Display";
import Keypad from "../../components/Keypad/Keypad";
import { Container } from "react-bootstrap";

export default function Calculator() {
  return (
    <Container
      className="d-flex flex-column align-items-center justify-content-center"
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        maxWidth: "400px",
        width: "100%",
      }}
    >
      <Display />
      <Keypad />
    </Container>
  );
}
