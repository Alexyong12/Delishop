import CustomerLayout from "@/components/customer.layout";
import CartProvider from "@/context/cart.context";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "react-hot-toast";
export default function RootLayout({children,}:{children:React.ReactNode}){
  return(
    <html lang="en">
      <body className={"bg-amber-50"}>
        <NextTopLoader color="green" showSpinner={false} /> 
        {/* Progress of top header */}
        <CartProvider> 
        <CustomerLayout>
          <Toaster position="top-right" reverseOrder={false} />
          {children}
        </CustomerLayout>
        </CartProvider>
      </body>
    </html>
  )
}
//In page, it has Cart Provider for share data to pages (like: addcart, increatment, deincreatment etc).
//Customer layout for manage of page (like: navbar , For phones)
