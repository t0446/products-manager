export const buttonsConfig = ({
    addInput, computeResult, resetInput, removeLast, recallFromMemory, saveToMemory, clearMemory,
}) => [
    {
      rows: [
        [
          { label: "1", action: (dispatch) => dispatch(addInput("1")), variant: "primary" },
          { label: "2", action: (dispatch) => dispatch(addInput("2")), variant: "primary" },
          { label: "3", action: (dispatch) => dispatch(addInput("3")), variant: "primary" },
        ],
        [
          { label: "4", action: (dispatch) => dispatch(addInput("4")), variant: "primary" },
          { label: "5", action: (dispatch) => dispatch(addInput("5")), variant: "primary" },
          { label: "6", action: (dispatch) => dispatch(addInput("6")), variant: "primary" },
        ],
        [
          { label: "7", action: (dispatch) => dispatch(addInput("7")), variant: "primary" },
          { label: "8", action: (dispatch) => dispatch(addInput("8")), variant: "primary" },
          { label: "9", action: (dispatch) => dispatch(addInput("9")), variant: "primary" },
        ],
        [
          { label: "0", action: (dispatch) => dispatch(addInput("0")), variant: "primary" },
          { label: "+", action: (dispatch) => dispatch(addInput("+")), variant: "warning" },
          { label: "-", action: (dispatch) => dispatch(addInput("-")), variant: "warning" },
        ],
        [
          { label: "*", action: (dispatch) => dispatch(addInput("*")), variant: "warning" },
          { label: "/", action: (dispatch) => dispatch(addInput("/")), variant: "warning" },
          { label: "%", action: (dispatch) => dispatch(addInput("%")), variant: "warning" },
        ],
        [
          { label: "=", action: (dispatch) => dispatch(computeResult()), variant: "success" },
          { label: "C", action: (dispatch) => dispatch(resetInput()), variant: "danger" },
          { label: "DEL", action: (dispatch) => dispatch(removeLast()), variant: "secondary" },
        ],
        [
          { label: "M+", action: (dispatch) => dispatch(saveToMemory()), variant: "secondary" },
          { label: "M", action: (dispatch) => dispatch(recallFromMemory()), variant: "secondary" },
          { label: "M-", action: (dispatch) => dispatch(clearMemory()), variant: "secondary" },
        ],
      ],
    },
  ];