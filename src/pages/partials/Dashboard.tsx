import { Button } from "@/components/ui/button";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ROUTES } from "@/constants/routes";
import { useGetMeApi } from "@/hooks/use-user";
import { useLogoutApi } from "@/hooks/useLogout"; 
import { useNavigate } from "react-router-dom"; 
import { toast } from "sonner";

function Dashboard() {
  const { data, isLoading, isError, error } = useGetMeApi();

  
  const { mutateAsync: logout } = useLogoutApi();
  const navigate = useNavigate();


  const handleLogout = async () => {
    try {
      const res = await logout();
      toast(res.data.message);
      navigate(ROUTES.login);
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading your profile...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">Error: {error?.message}</div>
      </div>
    );
  }

  
  return (
    <div className=" max-w-4xl mx-auto px-4 text-left">
      <div className="fixed top-0 left-0 w-full h-16 bg-green-100 shadow-md flex items-center justify-between px-6 z-50">
       {/* welcome */}
        <div className="flex items-baseline gap-2">
          <p className="text-lg font-extralight ">Welcome,</p>
          <p className="text-2xl font-extrabold text-green-800">
            {data?.data.username}
          </p>
        </div>

        {/* logout */}
        <Button
          variant="destructive"
          onClick={handleLogout}
          className="px-6 py-2 hover:bg-red-200"
        >
          Logout
        </Button>
      
      </div>
</div>
   
  );
}


export default Dashboard;
