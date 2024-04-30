const setAuthUserToLocalStorage = (data) =>{
    const now = Date.now();
    const expiryTime = now + (data.expires_in * 1000)
    data.expiryTime = expiryTime;
    console.log('Data',data ) 
    localStorage.setItem("user", JSON.stringify(data))
}

const isAuthenticated = () => {
    const userDataString = localStorage.getItem('user');
    if (!userDataString) {
        return false; // No user data found in localStorage
    }

    const userData = JSON.parse(userDataString);
    const accessToken = userData.access_token;
    const expiryTime = userData.expiryTime;

    if (!accessToken || !expiryTime) {
        return false; // Access token or expiry time is missing
    }
    const currentTime = Date.now();
    console.log('currentTime', currentTime)
    if (currentTime >= expiryTime) {
        return false; // Token has expired
    }

    return true; // User is authenticated
}



const TokenService = {
    setAuthUserToLocalStorage,
    isAuthenticated
};

export default TokenService