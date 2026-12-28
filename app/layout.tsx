import type { Metadata } from "next"; import "./globals.css";
export const metadata:Metadata={title:"Strong Stone Company",description:"Construction, design and finishing services."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
