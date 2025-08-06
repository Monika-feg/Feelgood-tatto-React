import { Button, ListGroup } from "react-bootstrap";
import { getBookings, deleteBooking } from "../util/BookingApi";
import { getUserIdFromToken } from "../util/Cookies";
import { useEffect, useState } from "react";
import "../styles/Bookings.css";

interface Category {
  id: string;
  categoryName: string;
  price: number;
  description: string;
}
type TimeSlot = "09:00" | "13:30";

interface Booking {
  id: string;
  userId: string;
  category: Category;
  bookingDate: string;
  timeSlot: TimeSlot;
  isBooked: boolean;
}

function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      const userId = getUserIdFromToken();

      try {
        const data = await getBookings(userId);
        setBookings(data);
      } catch (err) {
        console.error("Kunde inte hämta bokningar:", err);
        setError("Kunde inte hämta bokningar.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="mybookings-container">
        <p>Laddar bokningar...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mybookings-container">
        <p>{error}</p>
      </div>
    );
  }

  const handleDeleteBooking = async (bookingId: string) => {
    try {
      await deleteBooking(bookingId);
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
    } catch (err) {
      console.error("Kunde inte ta bort bokningen:", err);
      setError("Kunde inte ta bort bokningen.");
    }
  };

  return (
    <div className="mybookings-container">
      <header>
        <h1>Mina Bokningar</h1>
      </header>
      <ListGroup>
        {bookings.length === 0 && (
          <ListGroup.Item>Inga bokningar hittades</ListGroup.Item>
        )}
        {bookings.map((booking, index) => (
          <ListGroup.Item key={index} className="booking-item">
            <div className="booking-info">
              <span className="booking-date">
                <strong>Bokningsdatum:</strong> {booking.bookingDate} <br />
                <strong>Tid: </strong> {booking.timeSlot} <br />
              </span>
              <span className="booking-category">
                <strong>Kategori:</strong> {booking.category?.categoryName}{" "}
                <br />
              </span>
              <Button
                variant="danger"
                className="btn-danger"
                onClick={() => {
                  console.log("Försöker ta bort bokning med id:", booking.id);
                  handleDeleteBooking(booking.id);
                }}
              >
                Avboka
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default MyBookings;
