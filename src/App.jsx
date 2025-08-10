import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Calculator from "./Layout/Calculator/Calculator";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Provider store={store}>
      <Calculator />
    </Provider>
  );
}

export default App;
