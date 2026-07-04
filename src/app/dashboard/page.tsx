import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/auth/LogoutButton";
export default async function DashboardPage() {
  const session = await auth();

  if (!session) {
    redirect("/api/auth/signin");
  }


console.log(session);

return (
  <div>
    <p>ID: {session?.user?.id}</p>
    <p>Username: {session?.user?.username}</p>
    <p>Email: {session?.user?.email}</p>
  </div>
);

  // return (
  //   <div>
  //     <h1>Dashboard</h1>
  //     <p>Welcome {session.user?.name}</p>
  //     <p>{session.user?.email}</p>
  //     <LogoutButton/>
  //   </div>
  // );
}