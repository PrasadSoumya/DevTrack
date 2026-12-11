import './globals.css';

export const metadata = {
  title: 'DevTrack',
  description: 'An engineering issue investigation workspace',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
