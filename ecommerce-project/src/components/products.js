import babyShirt from "../assets/baby-shirt.png";
import dress from "../assets/dress.png";
import hoodie from "../assets/hoodie.png";
import jeans from "../assets/jeans.png";
import leatherJacket from "../assets/leather-jacket.png";
import shirtDress from "../assets/shirt-dress.png";
import shirt from "../assets/shirt.png";
import skater from "../assets/skater.png";
import skirt from "../assets/skirt.png";
import sleepsuit from "../assets/sleepsuit.png";
import sweater from "../assets/sweater.png";
import tshirt from "../assets/tshirt.png";

const products = [
  {
    id: 1,
    name: "Baby Shirt",
    price: 18.99,
    oldPrice: 22.99,
    onSale: true,
    NewArrival: false,
    category: "Kids",
    image: babyShirt,
  },
  {
    id: 2,
    name: "Floral Dress",
    price: 45.99,
    oldPrice: 55.99,
    onSale: true,
    NewArrival: true,
    category: "Women",
    image: dress,
  },
  {
    id: 3,
    name: "Classic Hoodie",
    price: 38.99,
    oldPrice: 38.99,
    onSale: false,
    NewArrival: true,
    category: "Men",
    image: hoodie,
  },
  {
    id: 4,
    name: "Everyday Jeans",
    price: 42.99,
    oldPrice: 50.99,
    onSale: true,
    NewArrival: false,
    category: "Men",
    image: jeans,
  },
  {
    id: 5,
    name: "Leather Jacket",
    price: 89.99,
    oldPrice: 105.99,
    onSale: true,
    NewArrival: false,
    category: "Women",
    image: leatherJacket,
  },
  {
    id: 6,
    name: "Shirt Dress",
    price: 48.99,
    oldPrice: 48.99,
    onSale: false,
    NewArrival: true,
    category: "Women",
    image: shirtDress,
  },
  {
    id: 7,
    name: "Casual Shirt",
    price: 32.99,
    oldPrice: 40.99,
    onSale: true,
    NewArrival: false,
    category: "Men",
    image: shirt,
  },
  {
    id: 8,
    name: "Skater Dress",
    price: 44.99,
    oldPrice: 44.99,
    onSale: false,
    NewArrival: true,
    category: "Women",
    image: skater,
  },
  {
    id: 9,
    name: "Pleated Skirt",
    price: 29.99,
    oldPrice: 35.99,
    onSale: true,
    NewArrival: false,
    category: "Women",
    image: skirt,
  },
  {
    id: 10,
    name: "Baby Sleepsuit",
    price: 24.99,
    oldPrice: 24.99,
    onSale: false,
    NewArrival: true,
    category: "Kids",
    image: sleepsuit,
  },
  {
    id: 11,
    name: "Kids Sweater",
    price: 35.99,
    oldPrice: 40.99,
    onSale: false,
    NewArrival: false,
    category: "Kids",
    image: sweater,
  },
  {
    id: 12,
    name: "Classic T-Shirt",
    price: 22.99,
    oldPrice: 28.99,
    onSale: true,
    NewArrival: false,
    category: "Men",
    image: tshirt,
  },
];

export default products;