// // import type { Metadata } from "next";
// // import localFont from 'next/font/local'
// // import "./globals.css";

// // const Jost = localFont({
// //   src: "../../public/fonts/Jost.ttf",
// //   variable: '--font-Jost'
// // })

// // const JostItalic = localFont({
// //   src: "../../public/fonts/Jost-Italic.ttf",
// //   variable: '--font-JostItalic'
// // })

// // const Inter = localFont({
// //   src: "../../public/fonts/Inter.ttf",
// //   variable: '--font-Inter'
// // })

// // export const metadata: Metadata = {
// //   title: "Nilac",
// //   description: "Nilac",
// // };

// // export default function RootLayout({
// //   children,
// // }: Readonly<{
// //   children: React.ReactNode;
// // }>) {
// //   return (
// //     <html lang="en">
// //       <body
// //         className={`${Jost.variable} ${JostItalic.variable} ${Inter.variable} antialiased bg-white`}
// //       >
// //         {children}
// //       </body>
// //     </html>
// //   );
// // }
// import type { Metadata } from "next";
// import localFont from "next/font/local";
// import "./globals.css";
// import Providers from "./provider"; // import your Providers

// const Jost = localFont({
//   src: "../../public/fonts/Jost.ttf",
//   variable: "--font-Jost",
// });

// const JostItalic = localFont({
//   src: "../../public/fonts/Jost-Italic.ttf",
//   variable: "--font-JostItalic",
// });

// const Inter = localFont({
//   src: "../../public/fonts/Inter.ttf",
//   variable: "--font-Inter",
// });

// export const metadata: Metadata = {
//   title: "Nilac",
//   description: "Nilac",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body
//         className={`${Jost.variable} ${JostItalic.variable} ${Inter.variable} antialiased bg-white`}
//       >
//         <Providers>
//           {" "}
//           <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
//         </Providers>
//       </body>
//     </html>
//   );
// }
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Providers from "./provider";
import React, { Suspense } from "react";

// Local Fonts
const Jost = localFont({
  src: "../../public/fonts/Jost.ttf",
  variable: "--font-Jost",
});

const JostItalic = localFont({
  src: "../../public/fonts/Jost-Italic.ttf",
  variable: "--font-JostItalic",
});

const Inter = localFont({
  src: "../../public/fonts/Inter.ttf",
  variable: "--font-Inter",
});

// Metadata
export const metadata: Metadata = {
  title: "Nilac",
  description: "Nilac",
};

// Spinner CSS
const spinnerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
};

const spinnerCircle: React.CSSProperties = {
  border: "6px solid #ffff",
  borderTop: "6px solid #ff5602",
  borderRadius: "50%",
  width: "50px",
  height: "50px",
  animation: "spin 2s linear infinite",
};

const spinnerAnimation = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

// Spinner Component
const LoadingSpinner = () => {
  return (
    <div style={spinnerStyle}>
      <div style={spinnerCircle}></div>
    </div>
  );
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Add animation keyframes to head
  if (typeof window !== "undefined") {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = spinnerAnimation;
    document.head.appendChild(styleSheet);
  }

  return (
    <html lang="en">
      <body
        className={`${Jost.variable} ${JostItalic.variable} ${Inter.variable} antialiased bg-white`}
      >
        <Providers>
          <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>
        </Providers>
      </body>
    </html>
  );
}
