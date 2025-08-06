
import axios from 'axios';
import Cookies from "js-cookie";

const BASE_URL = 'http://localhost:8080/api/bookings';

type Category = {
    id: string;
    categoryName : string;
    price: number;
    description: string;
}

type TimeSlot = "09:00" | "13:30";

type newBookingtype ={
    userId?: string;
    category: Category;
    bookingDate: string;
    timeSlot: TimeSlot;
    isBooked: boolean;

}


export async function createBooking(newBooking: newBookingtype) {
    const token = Cookies.get("token");
    if (!token) {
        throw new Error("Ingen token hittades");
    }

    try {
        const resp = await axios.post(`${BASE_URL}/newBooking`, newBooking,{
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return { sucsess: true, data: resp.data };

    }catch (e) {
        console.error("Error creating booking:", e);
        return { sucsess: false, error: e };
    }

}

export async function getAllAvailableTimes(bookingDate: string){
     
     const token = Cookies.get("token");
  if (!token) {
    throw new Error("Ingen token hittades");
  }
  console.log("Skickar token:", token);
    try{
        const rep = await axios.get(`${BASE_URL}/allTimes/${bookingDate}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        });
        return rep.data;

    }catch (error) {
        console.error("Error fetching bookings:", error);
        throw error;
    }

}



export async function getBookings(userId : string) {
    
    
     const token = Cookies.get("token");
  if (!token) {
    throw new Error("Ingen token hittades");
  }
  console.log("Skickar token:", token);
    try{
        const rep = await axios.get(`${BASE_URL}/${userId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        });
        return rep.data;

    }catch (error) {
        console.error("Error fetching bookings:", error);
        throw error;
    }
  
}

export async function deleteBooking(bookingId: string){
     const token = Cookies.get("token");
  if (!token) {
    throw new Error("Ingen token hittades");
  }
    try{
        const rep = await axios.delete(`${BASE_URL}/deleteBooking/${bookingId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        
        });
        
        return rep.data;

    }catch (error) {
        console.error("Error deleting booking:", error);
        throw error;
    }
    
}