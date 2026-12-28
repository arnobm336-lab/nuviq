import {currentUser,publicUser} from "@/lib/auth";import ProfileForm from "@/components/ProfileForm";
export const dynamic="force-dynamic";
export default async function ProfilePage(){const u=await currentUser();
 return <><h1 className="dash-h1">Profile / Settings</h1><ProfileForm user={u?publicUser(u):{name:"",email:"",role:"USER"}}/></>}
