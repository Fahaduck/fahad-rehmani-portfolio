import type {Metadata} from "next";
import {QuoteFollowUp} from "@/components/tools/tools";
export const metadata:Metadata={title:"Quote Follow Up Generator",description:"Three follow up messages for quotes that went quiet, spaced over ten days. Free, no login.",alternates:{canonical:"https://fahadrehmani.com/tools/quote-follow-up-generator"}};
export default function Page(){return <QuoteFollowUp/>}