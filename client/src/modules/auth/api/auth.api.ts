import {api} from "../../../lib/axios"

export type AuthUser = {
    id: string;
    fullName: string;
    email: string;
}

export type RegisterPayload = {
    fullName : string;
    email : string ;
    password: string;
    confirmPassword : string

}

export type LoginPayload = {
    email: string;
    password: string;
}

export type AuthResponse = {
    message : string ;
    user: AuthUser;
    accessToken : string;
}

export type RefreshTokenResponse = {
    message: string;
    accessToken: string;
}

export type RegisterResponse = AuthResponse
export type LoginResponse = AuthResponse

export const registerUser = async (payload: RegisterPayload): Promise<RegisterResponse> =>{
const response = await api.post<RegisterResponse>("/auth/register" , payload)

return response.data;
}

export const loginUser = async (payload: LoginPayload): Promise<LoginResponse> =>{
const response = await api.post<LoginResponse>("/auth/login" , payload)

return response.data;
}

export const refreshAccessToken = async (): Promise<RefreshTokenResponse> =>{
const response = await api.post<RefreshTokenResponse>("/auth/refresh-token")

return response.data;
}
