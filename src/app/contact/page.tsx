import type {Metadata} from "next";
import {ContactClient} from "@/components/pages/contact-client";
export const metadata:Metadata={title:"Contact Fahad Rehmani",description:"Book a 30 minute call or request a free AI audit for your business.",alternates:{canonical:"https://fahadrehmani.com/contact"}};
export default function Page(){return <ContactClient/>}