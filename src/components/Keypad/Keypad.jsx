import React from "react";
import { useDispatch } from "react-redux";
import {
  addInput,
  computeResult,
  resetInput,
  removeLast,
  saveToMemory,
  recallFromMemory,
  clearMemory,
} from "../../store/calculatorSlice";
import { buttonsConfig } from "./buttonsConfig";
import { Table, Button } from "react-bootstrap";

export default function Keypad() {
  const dispatch = useDispatch();

  const buttons = buttonsConfig({
    addInput, computeResult, resetInput, removeLast, saveToMemory, recallFromMemory, clearMemory,
  })
  
  return (
    <Table bordered className="text-center">
      <tbody>
        {buttons[0].rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map(({ label, action, variant }) => (
              <td key={label} className="p-1">
                <Button
                  variant={variant}
                  size="lg"
                  className="w-100"
                  onClick={() => action(dispatch)}
                >
                  {label}
                </Button>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
