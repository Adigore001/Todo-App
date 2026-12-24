import api from "./api";

export const add_task = async (data) => {
    const response = await api.post("/api/add-task", data)
    return response
}
export const get_data = async () => {
    const response = await api.get("/api/get-data")
    return response
}
export const fetch_Task_Data = async (id) => {
    const response = await api.get(`/api/get-task/${id}`)
    return response
}


export const update_task = async (id, data) => {
    const response = await api.put(`/api/update-task/${id}`, data)
    return response
}

export const delete_task = async (id) => {
    const response = await api.delete(`/api/delete-task/${id}`)
    return response
}

