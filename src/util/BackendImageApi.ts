import axios from "axios";
import * as qs from "qs";


const BASE_URL = 'http://localhost:8080/api/cloudinary';

export async function getGalleryImage(publicIds: string[]) {

    try{
        const response = await axios.get(`${BASE_URL}/gallery`,{
            params: {publicIds: publicIds},
            // tar bort hakparanteserna från urln
             paramsSerializer: params => qs.stringify(params, { arrayFormat: "repeat" })
        }); 
        return response.data; 
    }
    catch (error){
        console.error("Error fetching gallery image:", error);
        throw error; 
    }
  
    
}

export async function getBackroundImage(){
    try{
        const response = await axios.get(`${BASE_URL}/background`); 
        return response.data; 
    }
    catch (error){
        console.error("Error fetching background image:", error);
        throw error; 
    }
}