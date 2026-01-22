 export interface LoginPayload{
    email:string;
    password:string;

}
export interface RegisterPayload{
    username:string;
    email:string;
    password:string;
    
}
export interface AuthResponse{

    token:string;
    user:{
        id:number;
        email:string;
        name:string
    }
}