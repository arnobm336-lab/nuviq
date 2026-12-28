import {redirect} from "next/navigation";
import {currentUser,publicUser} from "@/lib/auth";
import DashboardShell from "@/components/DashboardShell";
export const dynamic="force-dynamic";
export default async function DashboardLayout({children}:{children:React.ReactNode}){
 const user=await currentUser();
 if(!user)redirect("/login");
 return <DashboardShell user={publicUser(user)}>{children}</DashboardShell>;
}
