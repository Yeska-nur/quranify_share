import './globals.css';

export const metadata = {
  title: 'Quranify',
  description: 'Listen to Quran recitations on Quranify',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
