import { baseUrl } from "./baseurl"
import axiosconfig from "./commonAPI"

export const getdetails=async()=>{
   return await axiosconfig("get",`${baseUrl}/music`,"")
}

export const adddetails=async(reqbody)=>{
    return await axiosconfig("post",`${baseUrl}/music`,reqbody)
}

export const deletedetails=async(id)=>{
    return await axiosconfig("delete",`${baseUrl}/music/${id}`,{})
}

export const editdetails=async(id,reqbody)=>{
    return await axiosconfig("put",`${baseUrl}/music/${id}`,reqbody)
}