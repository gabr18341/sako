import "./globals.css";

export const metadata = {
  title: "SAKO - جسر ثقافي سعودي كوري",
  description: "منصة إعلامية ثنائية اللغة للتبادل الثقافي والفني والمعرفي بين السعودية وكوريا",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700&family=Noto+Sans+KR:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
