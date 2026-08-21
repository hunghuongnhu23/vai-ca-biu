import '@/app/globals.css';
import Favicon from '@/assets/images/favicon.png';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Customer Support Center',
    icons: {
        icon: Favicon.src
    }
};

const RootLayout = ({
    children
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <html lang='en'>
            <body className={`font-body antialiased`}>{children}</body>
        </html>
    );
};
export default RootLayout;
