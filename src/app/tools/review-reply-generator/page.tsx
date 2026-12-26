import type {Metadata} from "next";
import {ReviewReply} from "@/components/tools/tools";
export const metadata:Metadata={title:"Review Reply Generator",description:"Paste a customer review, get reply drafts in your tone. Free, runs in your browser.",alternates:{canonical:"https://fahadrehmani.com/tools/review-reply-generator"}};
export default function Page(){return <ReviewReply/>}