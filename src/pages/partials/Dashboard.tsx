
 // or wherever you put this hook

import { useGetMeApi } from "@/hooks/use-user";


function Dashboard() {
  const { data, isLoading, isError, error } = useGetMeApi();

  // if (isLoading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-lg">Loading your profile...</div>
  //     </div>
  //   );
  // }

  // if (isError) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-red-500">Error: {error?.message}</div>
  //     </div>
  //   );
  // }

  return (
      <div className="">
        <h1>
          <p>Hello</p>
          <p className="text-left flex justify-self-start pt text-green-800 text-shadow-border font-extrabold "> {data?.data.username} </p>
        </h1>
    <div className=" items-center flex justify-center flex-col">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <p className="text-green-600 mb-4">You have navigated successfully!</p>

      <div className="bg-white shadow rounded-lg p-6 max-w-md">
        <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
        <div className="space-y-2">
          <p>
            <strong>User ID:</strong> {data?.data.id}
          </p>
          <p>
            <strong>Username:</strong> {data?.data.username}
          </p>
          <p>
            <strong>Email:</strong> {data?.data.email}
          </p>
          <p>
            <strong>Role:</strong> {data?.data.roles}
          </p>
        </div>
      </div>
    </div>
      </div>
  );
}

export default Dashboard;





// // pages/Dashboard.tsx
// import { useCurrentUser } from "@/hooks/useAuth";

// export default function Dashboard() {
//   const { data: user, isLoading } = useCurrentUser();

//   if (isLoading) return <div>Loading...</div>;

//   return (
//     <div>
//       <h1>Dashboard</h1>
//       <p>User ID: {user?.data.user.id}</p>
//       <p>Email: {user?.data.user.email}</p>
//       <p>Name: {user?.data.user.name}</p>
//     </div>
//   );
// }


