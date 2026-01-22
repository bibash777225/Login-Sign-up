import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
type Props={
    children:ReactNode; //support text fragment ,component 
}
export default function ProtectedRoutes({children}:Props){
    const token =localStorage.getItem("token");

    return token? children:<Navigate to="/login"/>
}