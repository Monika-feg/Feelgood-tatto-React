import axios from 'axios';

type newUserType = {
    email:string;
    password:string;
}

type loginType={
    email: string;
    password: string;
}


const BASE_URL = 'http://localhost:8080/api/users';

export async function login(newLogin: loginType) {
    try{
        const rep = await axios.post(`${BASE_URL}/login`, newLogin);
        return { success: true, data: rep.data };

    }catch(e){
        console.error("Error fetching user by ID:", e);
        return { success: false, error: e };
    }

}

export async function createUser(newUser: newUserType) {
    try {
        const resp = await axios.post(`${BASE_URL}/newUser`, newUser);
        return { success: true, data: resp.data };

    } catch (e) {
        console.error("Error creating new user:", e);
        return { success: false, error: e };
    }
    
}


  
