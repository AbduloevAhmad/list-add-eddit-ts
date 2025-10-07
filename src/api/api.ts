import type { AxiosResponse } from "axios"
import axios from "axios"
import type { IUserCreate, IUsers, IUserUpdatePayload } from "../entities"
import { createAsyncThunk } from "@reduxjs/toolkit"

const api = 'https://6889b2444c55d5c739532504.mockapi.io/tabline'

export const getUser = createAsyncThunk("Users/getUser", async () => {
    try {
        const res: AxiosResponse<IUsers[]> = await axios.get(api)
        return res.data
    } catch (error) {
        console.error(error)
    }
})

export const creatUser = createAsyncThunk("User/creatUser", async (data: IUserCreate, { dispatch }) => {
    try {
        await axios.post(api, data)
        dispatch(getUser())
    } catch (error) {
        console.log(error);
    }
})

export const deleteUser = createAsyncThunk("Users/deleteUser", async (id:number|undefined|string, { dispatch }) => {
    try {
        await axios.delete(`${api}/${id}`)
        dispatch(getUser())
    } catch (error) {
        console.log(error)
    }
})

export const getUserById = createAsyncThunk("User/getUserById", async (id: number | string) => {
    try {
        const res: AxiosResponse<IUsers> = await axios.get(`${api}/${id}`)
        return res.data
    } catch (error) {
        console.log(error)
    }
})

export const updateUser = createAsyncThunk("users/updateUser", async ({ data, id }: IUserUpdatePayload, { dispatch }) => {
    try {
        await axios.put(`${api}/${id}`, data);
        dispatch(getUser());
    } catch (error) {
        console.error(error);
    }
});
