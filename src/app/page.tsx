import "@/app/globals.css";
import SlidePage from "@/components/slide.page";
import HomePageCustomer from "./page/page";
export default function Home(){
  return(
    <article className="min-w-full">
      {/* <NavbarPage /> */}
      <SlidePage />
      {/* <Categories /> */}
      <HomePageCustomer />
    </article>
  );
};