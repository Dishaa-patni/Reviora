import {api} from "../../../lib/axios"

export type RegisterPayload = {
    fullName : string;
    email : string ;
    password: string;
    confirmPassword : string

}

export type RegisterResponse = {
    message : string ;
    user:{
        id: string;
        fullName: string;
        email: string
    };
    accessToken : string;
    refreshToken : string;
}

export const registerUser = async (payload: RegisterPayload): Promise<RegisterResponse> =>{
const response = await api.post<RegisterResponse>("/auth/register" , payload)

return response.data;
}