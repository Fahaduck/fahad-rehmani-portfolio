import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy Policy for fahadrehmani.com and NexFlow.", alternates: { canonical: "https://fahadrehmani.com/privacy" } };
export default function Page() {
  return <div className="prose-site mx-auto max-w-3xl px-5 py-16 sm:px-8">
    <h1 className="text-5xl font-black tracking-[-0.04em]">Privacy Policy</h1>
    <p>Last updated December 2026. This site is run by Fahad Rehmani, founder of NexFlow. Contact: fahad@fahadrehmani.com.</p>
    <h2>What we collect</h2>
    <p>If you request an audit or send an email, we receive the details you provide, such as your name, email and a description of your business problem. We use them to reply and to prepare for a call. We do not sell personal data.</p>
    <h2>Free tools</h2>
    <p>The tools under /tools run in your browser. Inputs are not sent to our servers, except the review QR maker which loads a QR image from a public QR service using the link you enter.</p>
    <h2>Cookies and advertising</h2>
    <p>This site may use cookies for basic analytics and, if advertising is enabled, Google AdSense may use cookies to serve ads based on your visits to this and other sites. You can opt out of personalised advertising through Google Ads Settings, and block cookies in your browser.</p>
    <h2>Your rights</h2>
    <p>Email us to see, correct or delete data you sent us. We respond within a reasonable time.</p>
  </div>;
}
