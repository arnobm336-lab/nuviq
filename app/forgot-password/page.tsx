import type { Metadata } from "next";
export const metadata: Metadata = { title: "Forgot password", robots: { index: false, follow: false } };
import {Suspense} from "react";import TokenForm from "@/components/TokenForm";
export default function Page(){return <Suspense><TokenForm mode="forgot"/></Suspense>}
