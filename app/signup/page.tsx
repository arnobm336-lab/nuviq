import type { Metadata } from "next";
export const metadata: Metadata = { title: "Sign up", robots: { index: false, follow: false } };
import AuthForm from "@/components/AuthForm";
export default function SignupPage() { return <AuthForm mode="signup" />; }
