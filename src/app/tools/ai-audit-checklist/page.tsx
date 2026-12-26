import type {Metadata} from "next";
import {AuditChecklist} from "@/components/tools/tools";
export const metadata:Metadata={title:"AI Audit Checklist for Small Business",description:"Tick the leaks in your business and see whether automation would pay for itself.",alternates:{canonical:"https://fahadrehmani.com/tools/ai-audit-checklist"}};
export default function Page(){return <AuditChecklist/>}