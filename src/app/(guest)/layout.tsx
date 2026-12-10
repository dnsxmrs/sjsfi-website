import SiteChrome from "../../components/SiteChrome";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <SiteChrome>
            <main id="main-content" className="flex-1 bg-white w-full">
                {children}
            </main>
        </SiteChrome>
    );
}