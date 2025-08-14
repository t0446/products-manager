import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    {
      ID: 1,
      name: "Product 1",
      price: 100,
      description: "Description of Product 1",
      creationDate: "2023-01-01",
      imageSrc: "./src/assets/prod1.jpg"
    },
    {
      ID: 2,
      name: "Apple 2",
      price: 200,
      description: "Description of Product 2",
      creationDate: "2023-02-01",
      imageSrc: "./src/assets/prod2.jpg"
    },
    {
      ID: 3,
      name: "Product 3",
      price: 50,
      description: "Description of Product 3",
      creationDate: "2023-03-01",
      imageSrc: "./src/assets/prod1.jpg"
    },
  ]
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.products.push(action.payload);
    },
    removeProduct: (state, action) => {
      state.products = state.products.filter(product => product.ID !== action.payload.ID);
    },
    updateProduct: (state, action) => {
      const index = state.products.findIndex(product => product.ID === action.payload.ID);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    }
  },
});

export const {
  addProduct,
  removeProduct,
  updateProduct
} = productsSlice.actions;

export default productsSlice.reducer;
