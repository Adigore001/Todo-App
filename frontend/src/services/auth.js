import api from "./api";

export const registerUser = async (userData) => {
    const responce = await api.post("/register", userData)

    return responce.data

}

export const loginuser = async (logindata) => {
    console.log(logindata)
    const response = await api.post("/login", logindata)

    return response.data
}
export const logoutuser = async () => {
    const response = await api.post(`/api/logout`)
    return response
}
