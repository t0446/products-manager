import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProductsList from "../components/ProductsList/ProductsList";
import ProductDetails from "../components/ProductDetails/ProductDetails";
import { useDispatch, useSelector } from 'react-redux';
import { addProduct, updateProduct, removeProduct } from "../store/productsSlice";

const ProductManager = () => {
  const [activeProduct, setActiveProduct] = useState({});
  const [addMode, setAddMode] = useState(true);

  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.products);

    const onChangeAddMode = (mode) => {
        setAddMode(mode);
    };

    const onEditProduct = (product) => {
        dispatch(updateProduct(product));
    };

    const addNewProduct = (product) => {
        product.price = Number(product.price);
        const date = new Date();
        product.ID = products[products.length-1].ID + 1;
        product.creationDate = date.toISOString().split('T')[0];
        dispatch(addProduct(product));
    };

    const onChangeActiveProduct = (productId) => {
        setAddMode(false);
        setActiveProduct(productId);
    };

    const onRemoveProduct = (product) => {
        dispatch(removeProduct(product));
    }

  return (
    <Container>
        <Row>
            <Col>
                <ProductsList 
                    onChangeActiveProduct={onChangeActiveProduct} 
                    onChangeAddMode={onChangeAddMode} 
                    removeProduct={onRemoveProduct}
                    activeProduct={activeProduct}
                    products={products}
                    setAddMode={onChangeAddMode}
                    />
            </Col>
            <Col>
                <ProductDetails 
                    activeProduct={activeProduct} 
                    onAddNewProduct={addNewProduct} 
                    addMode={addMode} 
                    editProduct={onEditProduct} />
            </Col>
        </Row>
  </Container>
  );
}

export default ProductManager;