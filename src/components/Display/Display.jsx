import React from 'react';
import { useSelector } from 'react-redux';
import { Form } from 'react-bootstrap';

export default function Display() {
  const expression = useSelector(state => state.calculator.expression);
  const result = useSelector(state => state.calculator.result);

  return (
    <div>
      <Form.Control
        as="textarea"
        value={result ? `${expression} = ${result}` : expression}
        readOnly
        className="mb-3"
      />
    </div>
  );
}
