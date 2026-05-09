import React, { useState, useEffect } from "react";
import { Form, Button, Container, Row, Col, Alert } from "react-bootstrap";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "./addProductForm.css";
import { ImageUploading } from "../redux/cloudinary";
import { toast } from "react-toastify";


const AddProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isEditMode = Boolean(id);
  const product = location.state?.product || null;


  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    desc: "",
    image: "",
  });

  const categories = [
    "Electronics",
    "Books",
    "Fashion",
    "Beauty",
    "Home",
    "Toys",
    "Grocery",
  ];

  useEffect(() => {
    if (isEditMode && product) {
      setFormData(product);
    }
  }, [product, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUploadImg = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const UploadURL = await ImageUploading(file);
      if (UploadURL) {
        setFormData((prev) => ({ ...prev, image: UploadURL }));
      } else {
        toast.error("Image uploading Failed");
      }
    }
  };




  const handleSubmit = async (e) => {
    console.log(formData);
    e.preventDefault();

    try {
      const cleanedData = {
        ...formData,
        category: formData.category.toLowerCase(),
      };

      if (isEditMode) {
        const response = await fetch(
          `http://localhost:5000/api/products/${id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(cleanedData),
          }
        );

        if (!response.ok) {
          throw new Error("Update failed");
        }

        toast.success("Product added successfully!");
      } else {
        const response = await fetch(
          "http://localhost:5000/api/products",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(cleanedData),
          }
        );

        if (!response.ok) {
          throw new Error("Product add failed");
        }

        toast.success("Product added successfully!");
      }

      navigate("/");
    } catch (error) {
      console.error("Error:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <Container className="add-product-form mt-4">
      <div className="d-flex justify-content-center mb-4">
        <h2 className="form-title">
          {isEditMode ? "Edit Product" : "Add New Product"}
        </h2>
      </div>

      <Form onSubmit={handleSubmit} className="flipkart-form">
        <div className="form-header">
          {isEditMode ? "EDIT PRODUCT DETAILS" : "ADD NEW PRODUCT"}
        </div>

        <div className="form-body p-4">
          <Row className="mb-4">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Group controlId="productName">
                <Form.Label>Product Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="productPrice">
                <Form.Label>Price (₹)</Form.Label>
                <Form.Control
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-4">
            <Col md={6} className="mb-3 mb-md-0">
              <Form.Group controlId="productCategory">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((cat, idx) => (
                    <option key={idx} value={cat.toLowerCase()}>
                      {cat}
                    </option>
                  ))}
                </Form.Select>

              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group controlId="productImage">
                <Form.Label>Upload Image</Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  onChange={handleUploadImg}
                  placeholder="Paste image URL"
                  required={!isEditMode}
                />

                {formData.image && (
                  <div className="Imagedetails">
                    <img src={formData.image} style={{ width: "100px" }} />
                    {/* <p>{form}</p> */}
                  </div>
                 )}
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-4" controlId="productDesc">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="desc"
              value={formData.desc}
              onChange={handleChange}
              placeholder="Enter product description"
              required
            />
          </Form.Group>

          <div className="d-flex justify-content-center">
            <Button variant="primary" type="submit" className="submit-btn">
              {isEditMode ? "UPDATE PRODUCT" : "ADD PRODUCT"}
            </Button>
          </div>
        </div>
      </Form>
    </Container>
  );
};

export default AddProduct;
