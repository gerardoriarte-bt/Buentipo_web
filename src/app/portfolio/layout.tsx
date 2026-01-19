import { Header } from '@/components/common/Header';
import { ContactSection } from '@/components/sections/contact';

export default function PortfolioLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <div className="min-h-screen bg-white">
                <Header variant="dark" />
                <div className="pt-20">
                    {children}
                </div>
                <ContactSection />
            </div>
        </>
    );
}
