import React, {useState, useEffect} from "react";
import { ListGroup, Card, Button, Container, Row, Col } from 'react-bootstrap';

function ProductsList({ onChangeActiveProduct, setAddMode, removeProduct, products }) {

  const sortOptions = {
    num: { key: "num", title: "By Number", func: (prods) => [...prods].sort((a, b) => a.price - b.price) },
    alpha: { key: "alpha", title: "By Name", func: (prods) => [...prods].sort((a, b) => a.name.localeCompare(b.name)) },
    // contains: { key: "contains", title: "free search", func: (prod, text) => prod.filter((prod) => prod.description.trim().includes(text)) },
  };
  const [visibleProducts, setVisibleProducts] = useState([]);

  const changeVisibleProducts = (key) => {
    const sortFunc = sortOptions[key]?.func;
    if (sortFunc) {
      setVisibleProducts(sortFunc(products));
    }
    console.log(visibleProducts);
  };

  useEffect(() => {
    setVisibleProducts(products);
  }, [products]);

  return (
    <ListGroup>
    <Container>
          <Row>
              <Col><Button variant="primary" onClick={() => setAddMode(true)}>Add New Product</Button></Col>
              <Col>
              <select onChange={(e) => changeVisibleProducts(e.target.value)}>
                {Object.values(sortOptions).map((option) => <option key={option.key} value={option.key}>{option.title}</option>)}
              </select>
              </Col>
          </Row>
    </Container>

      {visibleProducts.map((prod) => <ListGroup.Item key={prod.ID}>
      <Card onClick={() => onChangeActiveProduct(prod)}>
        <Card.Header>{prod.name}</Card.Header>
        <Card.Img variant="top" src={prod.imageSrc} />
        <Card.Body>
          <Card.Title>{prod.description}</Card.Title>
          <Button variant="secondary" onClick={() => removeProduct(prod)}>Delete</Button>
        </Card.Body>
      </Card>
      </ListGroup.Item>)}
    </ListGroup>
  );
}

export default ProductsList;