import React from "react";
import NavBar from "../components/NavBar";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
// importer axios pour faire des requetes http
import axios from "../api/axios";
// importer useEffect et useState pour faire des requetes http et stocker les données dans un state
import { useEffect, useState } from "react";
// Importer le contexte du panier pour pouvoir ajouter les produits au panier
import { CartContext } from "../context/CartContext.jsx";
// importer useContext pour utiliser le contexte du panier
import { useContext } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <header>
        <NavBar />
      </header>
      <main>
        <Container>
          <Row className="my-4">
            <Col>
              <h1>Nos produits</h1>
            </Col>
          </Row>
          <Row className="mb-4">
            <Col>
              {/* recherche produits formulaire */}
              <form className="d-flex">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Rechercher un produit"
                  aria-label="Search"
                />
                <Button variant="outline-success"> <i className="fas fa-search"></i>Rechercher</Button>
              </form>
            </Col>
          </Row>
          <Row>
            {/* Afficher les produits récupérés dans une carte */}
            {products.map((product) => (
              <Col md={3} key={product.id}>
                <Card>
                  {/* recuperer l'image du produit http://localhost:3000/uploads/ */}

                  <Card.Img variant="top" src={`http://localhost:3000/uploads/${product.image}`} />
                  <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <Card.Text>${product.price}</Card.Text>
                    <Button variant="primary" onClick={() => addToCart(product)}>
                      Ajouter au panier
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))} 
          </Row>
        </Container>

        {/* <Container>
          <Row>
            <Col md={3}>
              {" "}
              <Card style={{ width: "18rem" }}>
                <Card.Img variant="top" src="holder.js/100px180" />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make
                    up the bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>{" "}
            </Col>
            <Col md={3}>
              {" "}
              <Card style={{ width: "18rem" }}>
                <Card.Img variant="top" src="holder.js/100px180" />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make
                    up the bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>{" "}
            </Col>
            <Col md={3}>
              {" "}
              <Card style={{ width: "18rem" }}>
                <Card.Img variant="top" src="holder.js/100px180" />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make
                    up the bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>{" "}
            </Col>
            <Col md={3}>
              {" "}
              <Card style={{ width: "18rem" }}>
                <Card.Img variant="top" src="holder.js/100px180" />
                <Card.Body>
                  <Card.Title>Card Title</Card.Title>
                  <Card.Text>
                    Some quick example text to build on the card title and make
                    up the bulk of the card's content.
                  </Card.Text>
                  <Button variant="primary">Go somewhere</Button>
                </Card.Body>
              </Card>{" "}
            </Col>
          </Row>
        </Container> */}
      </main>
      <footer></footer>
    </>
  );
}
