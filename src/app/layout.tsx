import { InspectorProvider } from "@/components/detail/Inspector";
import { LibraryProvider } from "@/components/home/Library";
import type { Metadata } from "next";
import "./globals.css";
import "@/components/demos/craft.css";
import "@/components/demos/wave.css";
import "@/components/demos/instruments.css";
import { PreferencesProvider } from "@/lib/preferences";
import { SiteHeader } from "@/components/chrome/SiteHeader";
import { SiteFooter } from "@/components/chrome/SiteFooter";
import { ToastHost } from "@/components/chrome/ToastHost";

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
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem("raster-motion-theme");if(t==="dark"||t==="paper")d.setAttribute("data-theme",t);var l=localStorage.getItem("raster-motion-lang");if(l==="en"){d.lang="en";d.setAttribute("data-lang-pending","en");var p=location.pathname;if(p.indexOf("/topics/markdown")===0)document.title="Type & Space · Markdown — Raster Motion";else if(p.indexOf("/topics")===0)document.title="Deep-Dive Issues — Raster Motion";else document.title="Raster Motion — Interactive Motion Library";setTimeout(function(){d.removeAttribute("data-lang-pending");},1200);}else if(l==="zh"){d.lang="zh-CN";}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <PreferencesProvider>
          <LibraryProvider>
            <InspectorProvider>
              <div className="min-h-screen flex flex-col">
                <SiteHeader />
                <div className="flex-1">{children}</div>
                <SiteFooter />
              </div>
              <ToastHost />
            </InspectorProvider>
          </LibraryProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
