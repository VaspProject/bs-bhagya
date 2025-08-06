import axios from "axios";

const AppUrl = import.meta.env.VITE_APP_URL || "https://admintest.idolpharma.in";
const ApiUrl = `${AppUrl}/api`;
const ApiKey = import.meta.env.VITE_API_KEY || "TESTCBAPI1234";

const getData = async (endpoint) => {
    let token = localStorage.getItem('token');
    try {
        const url = `${ApiUrl}/${endpoint}`;
        const response = await axios.get(url, {
            headers: {
                'ApiKey': ApiKey,
                "Authorization": token ? `Bearer ${token}` : ''
            }
        });
        return response.data;
    } catch (error) {
        console.error('API Error:', error.message);
        throw error;
    }
};

const postData = async (endpoint, data, auth = false) => {
    let token = localStorage.getItem('token');
    let logged = auth;
    if(token){
        logged = true;
    }

    try {
        const url = `${ApiUrl}/${endpoint}`;
        const response = await axios.post(url, data, {
            headers: {
                "ApiKey": ApiKey,
                "Content-Type": "application/json",
                "Authorization": logged ? `Bearer ${token}` : ''
            },
        });
        return response.data;
    } catch (error) {
        return {
            message: error.response.data.error,
            status:error.response.status,
            error:error,
        };
    }
}


const formatItems = (rows) => {
    if (!Array.isArray(rows) || rows.length === 0) {
        console.error("Invalid rows data");
        console.error(rows);
        return [];
    }

    let keyNames = rows.shift();
    return rows.map((row) => {
        if (row.length !== keyNames.length) {
            console.error("Row length does not match key names length");
            return {};
        }
        return keyNames.reduce((obj, key, index) => {
            obj[key] = row[index];
            return obj;
        }, {});
    });
};

export { getData, postData, AppUrl, ApiUrl, formatItems };
