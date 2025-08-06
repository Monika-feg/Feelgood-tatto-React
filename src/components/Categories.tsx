import { Button, Card } from "react-bootstrap";
import "../styles/Cards.css";
import { useEffect, useState } from "react";
import { getGalleryImage } from "../util/BackendImageApi";
import Popup from "./Popup";
import Cookies from "js-cookie";
import { getCategories } from "../util/CategoryApi";

const ids = ["1000002379_dw7uoo", "1000002014_zpzpho"];

interface Category {
  id: string;
  categoryName: string;
  price: number;
  description: string;
}

function Categories() {
  const [urls, setUrls] = useState<string[]>([]);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selecedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    getGalleryImage(ids).then((data) => {
      setUrls(data);
    });
    getCategories().then(setCategories);
  }, []);

  const handleClick = (categoryName: string) => {
    const token = Cookies.get("token");
    if (!token) {
      alert("Du måste vara inloggad för att boka en tatuering.");
      return;
    }

    setSelectedCategory(
      categories.find((cat) => cat.categoryName === categoryName) || null
    );
    setShowModal(true);
  };

  return (
    <>
      <div className="backgroundWrapper">
        <div className="content">
          <header>
            <h1>Kategorier</h1>
          </header>
        </div>
        <div className="card-row">
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src={urls[0]} />
            <Card.Body>
              <Card.Title>Små tatueringar</Card.Title>
              <Card.Text>Pris: 800Kr Se exemplet ovan</Card.Text>
              <Button
                variant="primary"
                onClick={() => handleClick("small-tattoo")}
              >
                Boka
              </Button>
            </Card.Body>
          </Card>
          <Card style={{ width: "18rem" }}>
            <Card.Img variant="top" src={urls[1]} />
            <Card.Body>
              <Card.Title>Större tatueringar</Card.Title>
              <Card.Text>
                Pris: 800Kr/h Vid större tatueringar tillämpas timmpris
              </Card.Text>
              <Button
                variant="primary"
                onClick={() => handleClick("large-tattoo")}
              >
                Boka
              </Button>
            </Card.Body>
          </Card>
        </div>
        {showModal && (
          <Popup
            category={
              selecedCategory ?? {
                id: "",
                categoryName: "",
                price: 0,
                description: "",
              }
            }
            onClose={() => setShowModal(false)}
          />
        )}
      </div>
    </>
  );
}
export default Categories;
