import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/categories';

export async function getCategories() {
    try{
        const rep = await axios.get(`${BASE_URL}`);
        return rep.data;

    }catch (error) {
        console.error("Error fetching bookings:", error);
        throw error;
    }
  
}