import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import ProductManager from "./layout/ProductManager";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Provider store={store}>
      <ProductManager />
    </Provider>
  );
}


export default App;
