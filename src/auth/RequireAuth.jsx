import { Navigate } from "react-router-dom";
import { useAuth } from "./Auth";

export const RequireAuth = ({ children }) => {
    const auth = useAuth();
    console.log(auth);
    
    if (!auth.isValid) {
        return <Navigate to={"/Login"} />
    }
    return children;
}