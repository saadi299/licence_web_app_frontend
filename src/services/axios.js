import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://example.com/api/",
    headers: { "Request-Origin": "website" },
});

axiosInstance.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem("token");

    //checking if accessToken exists
    if (accessToken) {
        config.headers["Authorization"] = accessToken;
    }
    return config;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        //extracting response and config objects
        const { response, config } = error;
        //checking if error is Aunothorized error
        if (response.status === 401) {
            let refreshToken = localStorage.getItem("refreshToken");
            if (refreshToken) {
                //if refresh token exists in local storage proceed
                try {
                    //try refreshing token
                    const data = await axiosInstance.post("/refresh/", {
                        refresh: refreshToken,
                    });
                    let accessToken = data.data.accessToken;
                    if (accessToken) {
                        //if request is successiful and token exists in response data
                        //store it in local storage
                        localStorage.setItem("accessToken", accessToken);
                        //with new token retry original request
                        config.headers["Authorization"] = accessToken;
                        return axiosInstance(config);
                    }
                } catch (e) {
                    console.log(e);
                }
            }
        }
        //clear local storage and log user out
        logout();
        return error;
    }
);

const logout = () => {
    console.log("Logout Function called");
    //handle logout
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
};

const handleLogin = (email, password) => {
    axiosInstance
        .post("/login", { email: email, password: password })
        .then((response) => {
            const token = response.data.token;
            const refreshToken = response.data.refreshToken;
            localStorage.setItem("accessToken", token);
            localStorage.setItem("refreshToken", refreshToken);
            const user = response.data.user;
            //handle user
        })
        .catch((e) => console.log(e));
};

export { axiosInstance };
