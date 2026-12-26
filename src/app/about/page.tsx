import type {Metadata} from "next";
import {AboutClient} from "@/components/pages/about-client";
export const metadata:Metadata={title:"About Fahad Rehmani",description:"Web developer and AI automation builder, three years in the field, founder of NexFlow.",alternates:{canonical:"https://fahadrehmani.com/about"}};
export default function Page(){return <AboutClient/>}