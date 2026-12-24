import { InspectorProvider } from "@/components/detail/Inspector";
import { LibraryProvider } from "@/components/home/Library";
import type { Metadata } from "next";
import "./globals.css";
import { PreferencesProvider } from "@/lib/preferences";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";

export const metadata: Metadata = {
  title: "Raster Motion — 交互动效组件库",
  description: "Try a motion pattern, then copy the code or prompt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" data-theme="paper" suppressHydrationWarning>
      <body>
        <PreferencesProvider>
          <LibraryProvider>
            <InspectorProvider>
              <div className="min-h-screen flex flex-col">
                <SiteHeader />
                <div className="flex-1">{children}</div>
                <SiteFooter />
              </div>
            </InspectorProvider>
          </LibraryProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
