import {
      FaAppleAlt,
      FaCarrot,
      FaFish,
      FaBreadSlice,
      FaCheese,
} from "react-icons/fa";
import { GiMeat, GiCupcake } from "react-icons/gi";
import { MdLocalDrink } from "react-icons/md";
const categories = [
      {
            id: 1,
            name: "Fruits",
            slug: "fruits",
            icon: FaAppleAlt,
            color: "bg-red-100",
      },
      {
            id: 2,
            name: "Vegetables",
            slug: "vegetables",
            icon: FaCarrot,
            color: "bg-green-100",
      },
      {
            id: 3,
            name: "Drinks",
            slug: "drinks",
            icon: MdLocalDrink,
            color: "bg-blue-100",
      },
      {
            id: 4,
            name: "Bakery",
            slug: "bakery",
            icon: FaBreadSlice,
            color: "bg-yellow-100",
      },
      {
            id: 5,
            name: "Meat",
            slug: "meat",
            icon: GiMeat,
            color: "bg-red-100",
      },
      {
            id: 6,
            name: "Seafood",
            slug: "seafood",
            icon: FaFish,
            color: "bg-cyan-100",
      },
      {
            id: 7,
            name: "Dairy",
            slug: "dairy",
            icon: FaCheese,
            color: "bg-yellow-200",
      },
      {
            id: 8,
            name: "Dessert",
            slug: "dessert",
            icon: GiCupcake,
            color: "bg-pink-100",
      },
];

export default categories;