import './globals.css';

export const metadata = {
  title: 'Rove Delivery Narrative',
  description: 'A cinematic storytelling microsite capturing the shift to ROVE.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
