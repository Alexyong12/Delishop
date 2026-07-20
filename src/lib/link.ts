import { CiShoppingCart } from "react-icons/ci";
import { RxDashboard } from "react-icons/rx";
import { MdPayment } from "react-icons/md";
import { GoPerson } from "react-icons/go";
const Navbar=[

      {
            id:1,
            name: "Shop",
            herf: "/shop",
            icons: RxDashboard,
      },
      {
            id:2,
            name: "My Cart",
            herf: "/cart",
            icons: CiShoppingCart,
      },
      {
            id:3,
            name: "Checkout",
            herf: "/checkout",
            icons: MdPayment,
      },
      {
            id:4,
            name: "Profile",
            herf: "/profile",
            icons: GoPerson,
      },
];
export default Navbar;