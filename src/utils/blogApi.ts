import axios from "axios";

const API_URL = "http://localhost:3001";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    }
})

export const getAllBlogs = async() => {
    try {
        const res = await api.get("/blogs");
        return res.data;

    } catch (error) {
        throw new Error(error.response?.data || "Failed to get blogs");
    }
}

export const getBlogById = async(id) => {
    try {
        const res = await api.get(`/blogs/${id}`);
        return res.data;
    } catch (error) {
        throw new Error(error.response?.data || "Failed to fetch blog");
    }
}

export const createBlog = async(blog) => {
    try {
        const res = await api.post("/blogs", blog)
        return res.data;
    } catch (error) {
        throw new Error(error.response?.data || "Failed to fetch blog");
    }
}
