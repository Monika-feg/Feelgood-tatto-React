import { Button, Form } from "react-bootstrap";
import "../styles/Login.css";
import Register from "./Register";
import { useState } from "react";
import { login } from "../util/UserApi";
import Cookies from "js-cookie";

function Login() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleregister = async (e: any) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleLogin = async (e: any) => {
    e.preventDefault();
    const res = await login({ email, password });
    console.log("Login response:", res);
    console.log("res.data:", res.data);
    console.log("res.data.token:", res?.data?.token);

    if (res.success) {
      Cookies.set("token", res.data.token, { expires: 1 });
      alert("Inloggning lyckades!");
      window.location.href = "/";
    } else {
      alert("Inloggning misslyckades, kontrollera dina uppgifter.");
    }
  };
  return (
    <div className="login-container">
      <div className="login-box">
        <header>
          <h1>Logga in</h1>
        </header>
        <Form>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" onClick={handleLogin}>
            Logga in
          </Button>
          <Button variant="primary" type="submit" onClick={handleregister}>
            Registrera dig
          </Button>
        </Form>
      </div>
      {showModal && <Register onClose={() => setShowModal(false)} />}
    </div>
  );
}
export default Login;
