"use client"; 
import { usePathname } from "next/navigation";
import NavbarPage from "./navbar/navbar.page";
import MobilePageNavbar from "./category/navbar.moblie";
export default function CustomerLayout({children,}: {children: React.ReactNode;}) {
      const pathname = usePathname();
      const hideNavbar =
            (pathname.startsWith("/category/") && pathname !== "/category") ||
            (pathname.startsWith("/shop/") && pathname !== "/shop") ||
            (pathname.startsWith("/seller/") && pathname !== "/seller");
      //In Page two it has slug page
      const mobileNavbarConfig: Record<string,{ title: string; backHref: string;}> = {
            "/cart": {
                  title: "My Cart",
                  backHref: "/",
            },
            "/checkout": {
                  title: "Checkout",
                  backHref: "/cart",
            },
            "/profile": {
                  title: "My Profile",
                  backHref: "/",
            },
      };
      const mobileNavbar = mobileNavbarConfig[pathname];
      return (
            <>
            {/* check condition of category for display nav bar, check index */}
                  {mobileNavbar ? (
                        <>
                              {/* Mobile */}
                              <div className="lg:hidden">
                                    <MobilePageNavbar
                                          title={mobileNavbar.title}
                                          backHref={mobileNavbar.backHref}
                                    />
                              </div>
                              {/* Desktop */}
                              <div className="hidden lg:block">
                                    <NavbarPage />
                              </div>
                        </>
                  ) : (
                        !hideNavbar && <NavbarPage />
                  )}

                  {children}
            </>
      );
}