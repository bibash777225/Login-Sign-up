import { useGetMeApi } from "@/hooks/use-user";
import { Loader2 } from "lucide-react";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoutes() {
  const { data, isLoading } = useGetMeApi();
  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  }
  return data?.data.id ? <Outlet /> : <Navigate to="/login" />;
}
