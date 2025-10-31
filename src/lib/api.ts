import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {"Content-Type": "application/json", Accept: "application/json"}
})

export type SensorResponseDTO = {
    tags: string []
    total: number
}


async function findAll(): Promise<SensorResponseDTO>{
    const response = await api.get<SensorResponseDTO>("/sensor");
    return response.data;
}

export const SensorService = {
findAll
}