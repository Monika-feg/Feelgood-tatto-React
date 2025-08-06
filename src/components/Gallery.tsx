import { useEffect, useState } from "react";
import "../styles/Gallery.css";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { getGalleryImage } from "../util/BackendImageApi";

const ids = [
  "1000001590_gzmv4u",
  "1000001821_nqpylb",
  "1000001970_uwt4h5",
  "1000002014_zpzpho",
  "1000002064_tnqwhm",
  "1000002116_lcud1p",
  "1000002132_ydgrjz",
  "1000002155_oo85ub",
  "1000002175_x4vayg",
  "1000002183_zim9eu",
  "1000002222_c6gthw",
  "1000002249_adhdpi",
  "1000002300_rzcp3r",
  "1000002363_ouyeff",
  "1000002378_nsyn6o",
  "1000002379_dw7uoo",
  "1000002400_whnflx",
  "1000002608_i6pcgd",
  "1000002665_mcwj5o",
  "1000002722_k0n0fw",
];
function Gallery() {
  const [urls, setUrls] = useState<string[]>([]);

  useEffect(() => {
    getGalleryImage(ids).then((data) => {
      setUrls(data);
    });
  }, []);
  return (
    <>
      <div className="backgroundWrapper">
        <div className="content">
          <header>
            <h1>Galleri</h1>
          </header>
        </div>
        <Container>
          <Row>
            <div className="gallery-grid">
              {urls.map((url, i) => (
                <Col xs={6} md={4} key={i}>
                  <img
                    className="gallery-image"
                    src={url}
                    alt={`Galleri ${i}`}
                    key={i}
                  />
                </Col>
              ))}
            </div>
          </Row>
        </Container>
      </div>
    </>
  );
}
export default Gallery;
