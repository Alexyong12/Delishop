import { CiShoppingCart } from "react-icons/ci";
import { RxDashboard } from "react-icons/rx";
import { MdPayment } from "react-icons/md";
import { GoPerson } from "react-icons/go";
import { BiHomeAlt2 } from "react-icons/bi";

const NavbarIcons=[
      {
            id:1,
            name:"Home",
            herf:"/",
            icons: BiHomeAlt2,
      },
      {
            id:2,
            name: "Shop",
            herf: "/shop",
            icons: RxDashboard,
      },
      {
            id:3,
            name: "My Cart",
            herf: "/cart",
            icons: CiShoppingCart,
      },
      {
            id:4,
            name: "Checkout",
            herf: "/checkout",
            icons: MdPayment,
      },
      {
            id:5,
            name: "Profile",
            herf: "/profile",
            icons: GoPerson,
      },
];
export default NavbarIcons;