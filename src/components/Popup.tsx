import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Calendar from "react-calendar";
import { createBooking, getAllAvailableTimes } from "../util/BookingApi";
import { getUserIdFromToken } from "../util/Cookies";

interface Category {
  id: string;
  categoryName: string;
  price: number;
  description: string;
}

interface PopupProps {
  onClose: () => void;
  category: Category;
}

function Popup({ onClose, category }: PopupProps) {
  const [date, setDate] = useState<Date>(new Date());
  const [selectedTime, setSelektedTime] = useState<"09:00" | "13:30">("09:00");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);

  const handleClick = async (e: any) => {
    e.preventDefault();
    let userId: string;
    try {
      userId = getUserIdFromToken();

      const dateString = date.toISOString().split("T")[0];

      const bookingData = {
        userId: userId,
        category: category,
        bookingDate: dateString,
        timeSlot: selectedTime,
        isBooked: true,
      };
      console.log("Skickar bokning:", bookingData);

      const res = await createBooking(bookingData);
      if (res.sucsess) {
        alert("Bokning skapad!");
        onClose();
      } else {
        alert("Fel vid bokning: " + res.error);
      }
    } catch (e) {
      alert(" Du är inte inloggad");
    }
  };
  useEffect(() => {
    const fetchBookedTimes = async () => {
      try {
        const availableTimes = await getAllAvailableTimes(
          date.toISOString().split("T")[0]
        );
        console.log("Alla bokningar:", availableTimes);

        const allTimes = ["09:00", "13:30"];
        const booked = allTimes.filter(
          (time) => !availableTimes.includes(time)
        );

        setBookedTimes(booked);
      } catch (e) {
        console.error("Kunde inte hämta bokningar ", e);
      }
    };

    fetchBookedTimes();
  }, [date]);

  return (
    <Modal show onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Boka tatuering</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Välj en tid i kalendern nedan</p>
        <Calendar
          onChange={(value) => {
            if (value instanceof Date) {
              setDate(value);
            } else if (Array.isArray(value) && value[0] instanceof Date) {
              setDate(value[0]);
            }
          }}
          value={date}
        />
        <div style={{ marginTop: "1rem" }}>
          <p>Välj tid</p>
          <Form>
            <Form.Check
              type="radio"
              label={
                bookedTimes.includes("09:00")
                  ? "09:00 (Upptagen)"
                  : "09:00 (Ledig)"
              }
              name="bookingTime"
              value="09:00"
              checked={selectedTime === "09:00"}
              onChange={(e) =>
                setSelektedTime(e.target.value as "09:00" | "13:30")
              }
              disabled={bookedTimes.includes("09:00")}
            />
            <Form.Check
              type="radio"
              label={
                bookedTimes.includes("13:30")
                  ? "13:30 (Upptagen)"
                  : "13:30 (Ledig)"
              }
              name="bookingTime"
              value="13:30"
              checked={selectedTime === "13:30"}
              onChange={(e) =>
                setSelektedTime(e.target.value as "09:00" | "13:30")
              }
              disabled={bookedTimes.includes("13:30")}
            />
          </Form>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Stäng
        </Button>
        <Button variant="primary" onClick={handleClick}>
          Spara bokning
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Popup;
