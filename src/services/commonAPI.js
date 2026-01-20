import axios from "axios";

const axiosconfig =async(method,url,reqbody)=>{
let config={
    method:method,
    url:url,
    data:reqbody
}
return await axios(config).then((res)=>{
    return res
 }).catch((err)=>{
    return err
 })

}

export default axiosconfig