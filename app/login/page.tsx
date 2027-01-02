import type { Metadata } from "next";
export const metadata: Metadata = { title: "Log in", robots: { index: false, follow: false } };
import AuthForm from "@/components/AuthForm";
export default function LoginPage() { return <AuthForm mode="login" />; }
