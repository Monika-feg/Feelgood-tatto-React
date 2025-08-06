import { Button, Modal, Form } from "react-bootstrap";
import { createUser } from "../util/UserApi";
import { useState } from "react";
interface PopupProps {
  onClose: () => void;
}

interface ErrorResponse {
  response?: {
    data?: {
      message?: string;
      [key: string]: any;
    };
  };
  message?: string;
  [key: string]: any;
}

function Register({ onClose }: PopupProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleRegister = async (e: any) => {
    e.preventDefault();
    const res = await createUser({ email, password });
    if (res.success) {
      alert("Användare skapad!");
      onClose();
    } else {
      const err = res.error as ErrorResponse;
      if (err.response?.data?.message) {
        alert("Fel vid registrering: " + err.response.data.message);
      } else if (err.response?.data) {
        alert("Fel vid registrering: " + JSON.stringify(err.response.data));
      } else if (err.message) {
        alert("Fel vid registrering: " + err.message);
      } else {
        alert("Fel vid registrering: " + JSON.stringify(err));
      }
    }
  };
  return (
    <Modal show onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Registrera dig</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="registerEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Ange email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="registerPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Ange lösenord"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Stäng
        </Button>
        <Button variant="primary" onClick={handleRegister}>
          Spara
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
export default Register;
