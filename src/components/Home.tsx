import { useEffect, useState } from "react";
import "../App.css";
import { getBackroundImage } from "../util/BackendImageApi";

function Home() {
  const [backroundImage, setBackroundImage] = useState<string | null>(null);

  useEffect(() => {
    getBackroundImage().then((data) => {
      setBackroundImage(data);
    });
  }, []);

  return (
    <div className="backgroundWrapper">
      {backroundImage && (
        <img className="backgroundImage" src={backroundImage} alt="Bakgrund" />
      )}
      <div className="content">
        <header>
          <h1>FeelGood Ink</h1>
        </header>
        <br />
        <div>
          <p>
            Jag heter Sebastian och driver Feelgood Ink en liten studio med
            stort hjärta.
            <br />
            Här får du tatueringar med känsla, i en lugn och personlig miljö.
            <br />
            Ingen stress, inga konstigheter bara schyssta samtal, bra stämning
            och bläck du kommer vara stolt över.
          </p>
        </div>
      </div>
    </div>
  );
}
export default Home;
