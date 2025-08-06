import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import "../styles/Nevbar.css";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

function Nevbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!Cookies.get("token"));
  }, []);

  const handleLogout = () => {
    Cookies.remove("token");
    setIsLoggedIn(false);
    window.location.href = "/login";
    window.location.reload();
  };
  return (
    <div className="sidebar nav flex-column">
      <Navbar className="bg-body-tertiary">
        <Container>
          <Link to="/" className="navbar-brand">
            Home
          </Link>
        </Container>
      </Navbar>
      <br />
      <Navbar className="bg-body-tertiary">
        <Container>
          <Link to="/gallery" className="navbar-brand">
            Galleri
          </Link>
        </Container>
      </Navbar>
      <br />
      <Navbar className="bg-body-tertiary">
        <Container>
          <Link to="/categories" className="navbar-brand">
            Kategorier
          </Link>
        </Container>
      </Navbar>
      <br />
      <Navbar className="bg-body-tertiary">
        <Container>
          {isLoggedIn && (
            <Link to="/mybookings" className="navbar-brand">
              Mina bokningar
            </Link>
          )}
        </Container>
      </Navbar>
      <br />
      <div className="login-link-bottom">
        <Navbar className="bg-body-tertiary">
          <Container>
            {isLoggedIn ? (
              <span
                className="navbar-brand"
                style={{ cursor: "pointer" }}
                onClick={handleLogout}
              >
                Logga ut
              </span>
            ) : (
              <Link to="/login" className="navbar-brand">
                Logga in
              </Link>
            )}
          </Container>
        </Navbar>
      </div>
    </div>
  );
}
export default Nevbar;
