import type {Metadata} from "next";
import {MissedLead} from "@/components/tools/tools";
export const metadata:Metadata={title:"Missed Lead Cost Calculator",description:"Put in your missed calls, job value and close rate. See what unanswered leads cost per month and per year.",alternates:{canonical:"https://fahadrehmani.com/tools/missed-lead-cost-calculator"}};
export default function Page(){return <MissedLead/>}