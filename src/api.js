import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL

//For Navbar
export const fetchNavbar = async () => {
    const response = await axios.get(`http://127.0.0.1:8000/api/navbar/`);
    return response.data.filter(item => item.is_active).sort((a,b) => a.order - b.order);
}


//For Footer
export const fetchFooter = async() =>
{
    const response = await axios.get(`${API_URL}/footer/`);
    return response.data.filter(item => item.is_active).sort((a,b) => a.order - b.order);

}

//For Home
export const fetchHome = async() =>
{
    const response = await axios.get(`${API_URL}/home/`);
    return response.data
}