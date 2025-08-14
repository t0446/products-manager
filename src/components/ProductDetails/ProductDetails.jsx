import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, Button, Form } from "react-bootstrap";
import { fields } from "./fields";
// import { useParams } from "react-router-dom";

function ProductDetails({ activeProduct, addMode, onAddNewProduct, editProduct }) {

    // const { id } = useParams();

    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
          name: activeProduct.name || '',
          description: activeProduct.description || '',
          price: activeProduct.price || '',
        }
      });

    const onSubmit = (data) => {
      if (!addMode) {
        editProduct({...activeProduct, ...data});
      } else {
        onAddNewProduct(data);
        reset();
    };
  }
  useEffect(() => {
    reset({
      name: addMode ? '' : activeProduct.name || '',
      description: addMode ? '' : activeProduct.description || '',
      price: addMode ? '' : activeProduct.price || '',
    });
  }, [reset, activeProduct, addMode]);

  return (
    <Card>
      <Card.Header>
        <Card.Title>{addMode ? "Add New Product" : "Edit Product"}</Card.Title>
      </Card.Header>
      <Card.Body>
        <Form>
            {fields.map((f) => <Form.Group key={f.name} className="mb-3">
                <Form.Label>{f.title}</Form.Label>
                <Form.Control type={f.type} {...register(f.name, {
                  required: f.required,
                })} />
            </Form.Group>)}
        </Form>
      </Card.Body>
      <Card.Footer>
        <Button variant="primary" type="submit" title="Submit" onClick={handleSubmit(onSubmit)}>
          Save Changes
        </Button>
      </Card.Footer>
    </Card>
  );
}

export default ProductDetails;