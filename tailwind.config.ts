import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { bone:"#FAF7F2", ink:"#111110", orange:{DEFAULT:"#E85D04"}, mut:"#55534E", line:"#D8D0C4" },
    fontFamily: { sans:["var(--font-sans)","Archivo","system-ui","sans-serif"], heading:["var(--font-sans)","Archivo","system-ui","sans-serif"], mono:["var(--font-mono)","JetBrains Mono","monospace"] },
    borderRadius: { none:"0", DEFAULT:"0", sm:"0", md:"0", lg:"0", xl:"0", "2xl":"0", "3xl":"0", full:"9999px" },
  } },
  plugins: [],
};
export default config;
