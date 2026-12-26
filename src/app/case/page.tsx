import type {Metadata} from "next";
import {CaseClient} from "@/components/pages/case-client";
export const metadata:Metadata={title:"Work by Fahad Rehmani",description:"NexFlow, a logistics CRM and dashboard, a live client website, and personal automation systems.",alternates:{canonical:"https://fahadrehmani.com/case"}};
export default function Page(){return <CaseClient/>}