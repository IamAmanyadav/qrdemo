import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export const categories = ["All dishes", "Snacks & Tawa", "Fried Items", "Rice & Biryani", "Coffee"] as const;
export type MenuCategory = (typeof categories)[number];
export type Portion = "single" | "double";

export interface Dish {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "All dishes">;
  price: number;
  doublePrice?: number;
  portions: Portion[];
  description: string;
  image?: string;
}

const foodPhoto = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80";
const tawaPhoto = "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80";
const friedPhoto = "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80";

function dish(
  id: string,
  name: string,
  category: Dish["category"],
  price: number,
  description: string,
  image = category === "Fried Items" || category === "Rice & Biryani" ? friedPhoto : tawaPhoto,
  doublePrice?: number,
): Dish {
  return {
    id,
    name,
    category,
    price,
    description,
    portions: doublePrice ? ["single", "double"] : ["single"],
    ...(category === "Coffee" ? {} : { image }),
    ...(doublePrice ? { doublePrice } : {}),
  };
}

export const dishes: Dish[] = [
  dish("chicken-tawa", "Chicken Tawa", "Snacks & Tawa", 400, "Chicken Tawa, prepared with fragrant Nepali spices and served fresh from our kitchen.", tawaPhoto),
  dish("mutton-tawa", "Mutton Tawa", "Snacks & Tawa", 600, "Mutton Tawa, prepared with fragrant Nepali spices and served fresh from our kitchen.", tawaPhoto),
  dish("pork-tawa", "Pork Tawa", "Snacks & Tawa", 500, "Pork Tawa, prepared with fragrant Nepali spices and served fresh from our kitchen.", tawaPhoto),
  dish("fish-tawa", "Fish Tawa", "Snacks & Tawa", 450, "Fish Tawa, prepared with fragrant Nepali spices and served fresh from our kitchen.", tawaPhoto),
  dish("mutton-pakku", "Mutton Pakku", "Snacks & Tawa", 600, "Mutton Pakku, prepared with fragrant Nepali spices and served fresh from our kitchen.", tawaPhoto),
  dish("bokako-pakku", "Bokako Pakku", "Snacks & Tawa", 600, "Bokako Pakku, prepared with fragrant Nepali spices and served fresh from our kitchen.", tawaPhoto),
  dish("local-chicken-fried", "Local Chicken Fried", "Fried Items", 600, "Local Chicken Fried, prepared with fragrant Nepali spices and served fresh from our kitchen.", friedPhoto),
  dish("bhutan-fry", "Bhutan Fry", "Fried Items", 300, "Bhutan Fry, prepared with fragrant Nepali spices and served fresh from our kitchen.", friedPhoto),
  dish("buff-chilli", "Buff Chilli", "Snacks & Tawa", 500, "Tender buff tossed with peppers, onions and a lively house chilli sauce."),
  dish("chicken-sadheko", "Chicken Sadheko", "Snacks & Tawa", 400, "A bright, spicy Nepali chicken salad with fresh herbs and mustard oil."),
  dish("sausage-boiled", "Sausage Boiled", "Snacks & Tawa", 240, "Sausage Boiled, prepared with fragrant Nepali spices and served fresh from our kitchen.", foodPhoto, 400),
  dish("buff-sadheko", "Buff Sadheko", "Snacks & Tawa", 420, "Smoky buff mixed with sharp lemon, green chilli and Nepali herbs."),
  dish("pork-sadheko", "Pork Sadheko", "Snacks & Tawa", 430, "Grilled pork dressed with fresh onion, chilli, herbs and lemon."),
  dish("aloo-sadheko", "Aloo Sadheko", "Snacks & Tawa", 180, "Boiled potatoes tossed with toasted sesame, herbs and chilli."),
  dish("peanut-sadheko", "Peanut Sadheko", "Snacks & Tawa", 180, "Crunchy peanuts with red onion, tomato, lemon and green chilli."),
  dish("chicken-sekuwa", "Chicken Sekuwa", "Snacks & Tawa", 450, "Charcoal-grilled chicken marinated with traditional Nepali spices."),
  dish("pork-sekuwa", "Pork Sekuwa", "Snacks & Tawa", 480, "Juicy pork skewers grilled over charcoal with a house spice blend."),
  dish("buff-sekuwa", "Buff Sekuwa", "Snacks & Tawa", 480, "Nepali-style marinated buff, slowly grilled over charcoal."),
  dish("chicken-chhoila", "Chicken Chhoila", "Snacks & Tawa", 400, "Smoky chicken with mustard oil, garlic and fresh green herbs."),
  dish("buff-chhoila", "Buff Chhoila", "Snacks & Tawa", 420, "Traditional smoky buff chhoila with a punch of toasted spice."),
  dish("pork-chhoila", "Pork Chhoila", "Snacks & Tawa", 430, "Charred pork tossed with ginger, garlic and a warm chilli dressing."),
  dish("chicken-tas", "Chicken Tas", "Snacks & Tawa", 450, "Sizzling chicken with beaten rice and a tangy house pickle."),
  dish("buff-tas", "Buff Tas", "Snacks & Tawa", 480, "A local favourite of spiced buff, chiura and fresh pickle."),
  dish("pork-tas", "Pork Tas", "Snacks & Tawa", 480, "Sizzling pork served the Nepali way with beaten rice."),
  dish("chicken-wings", "Chicken Wings", "Snacks & Tawa", 380, "Crispy chicken wings finished with our house spice mix."),
  dish("buff-fry", "Buff Fry", "Fried Items", 350, "Tender buff bites fried with garlic, chilli and Nepali spices.", friedPhoto),
  dish("chicken-fry", "Chicken Fry", "Fried Items", 380, "Golden fried chicken seasoned with fragrant house spices.", friedPhoto),
  dish("pork-fry", "Pork Fry", "Fried Items", 400, "Crispy-edged pork fried with onion and green chilli.", friedPhoto),
  dish("fish-fry", "Fish Fry", "Fried Items", 400, "Fresh fish fried until golden with a light masala coating.", friedPhoto),
  dish("chicken-chilli", "Chicken Chilli", "Fried Items", 400, "Crispy chicken tossed in a savoury chilli and pepper sauce.", friedPhoto),
  dish("buff-chilli-fry", "Buff Chilli Fry", "Fried Items", 450, "Buff stir-fried with peppers, onion and house chilli sauce.", friedPhoto),
  dish("buff-momo-fry", "Buff Momo Fry", "Fried Items", 260, "Pan-fried buff dumplings with a side of tomato sesame achar.", friedPhoto),
  dish("chicken-momo-fry", "Chicken Momo Fry", "Fried Items", 260, "Crispy chicken dumplings served with our homemade achar.", friedPhoto),
  dish("veg-fried-rice", "Veg Fried Rice", "Rice & Biryani", 210, "Wok-tossed rice with seasonal vegetables and a hint of garlic.", friedPhoto),
  dish("chicken-fried-rice", "Chicken Fried Rice", "Rice & Biryani", 280, "Wok-fried rice with tender chicken, egg and fresh vegetables.", friedPhoto),
  dish("buff-fried-rice", "Buff Fried Rice", "Rice & Biryani", 300, "Fragrant wok-fried rice with spiced buff and fresh vegetables.", friedPhoto),
  dish("egg-fried-rice", "Egg Fried Rice", "Rice & Biryani", 240, "Lightly seasoned fried rice with egg and spring onion.", friedPhoto),
  dish("veg-biryani", "Veg Biryani", "Rice & Biryani", 280, "Aromatic basmati rice layered with vegetables and warming spices.", foodPhoto),
  dish("chicken-biryani", "Chicken Biryani", "Rice & Biryani", 380, "Fragrant basmati rice and chicken slow-cooked with whole spices.", foodPhoto),
  dish("mutton-biryani", "Mutton Biryani", "Rice & Biryani", 480, "Tender mutton and aromatic rice with a traditional spice blend.", foodPhoto),
  dish("thakali-khana-set", "Thakali Khana Set", "Rice & Biryani", 550, "A hearty Thakali platter with rice, lentils, greens and seasonal sides.", foodPhoto),
  dish("chicken-thali", "Chicken Thali", "Rice & Biryani", 450, "A comforting plate of chicken curry, rice, lentils and fresh sides.", foodPhoto),
  dish("veg-thali", "Veg Thali", "Rice & Biryani", 350, "A wholesome Nepali plate with rice, lentils, greens and seasonal curry.", foodPhoto),
  dish("espresso", "Espresso", "Coffee", 100, "A rich, freshly pulled shot with a smooth finish."),
  dish("americano", "Americano", "Coffee", 140, "A smooth espresso lengthened with hot water."),
  dish("cappuccino", "Cappuccino", "Coffee", 180, "Espresso with steamed milk and a soft layer of foam."),
  dish("cafe-latte", "Cafe Latte", "Coffee", 180, "A mellow espresso paired with warm, silky steamed milk."),
  dish("mocha", "Mocha", "Coffee", 220, "Espresso, chocolate and steamed milk in one comforting cup."),
  dish("black-coffee", "Black Coffee", "Coffee", 120, "Freshly brewed coffee, served black and warm."),
  dish("milk-coffee", "Milk Coffee", "Coffee", 150, "Fresh coffee blended with warm milk."),
  dish("cold-coffee", "Cold Coffee", "Coffee", 220, "A creamy, chilled coffee blended until smooth."),
  dish("flat-white", "Flat White", "Coffee", 190, "A balanced espresso topped with velvety steamed milk."),
  dish("ginger-tea", "Ginger Tea", "Coffee", 80, "A warming cup of tea simmered with fresh ginger."),
];

export type OrderStatus = "New" | "Preparing" | "Served" | "Cancelled";
export interface OrderItem {
  dishId: string;
  name: string;
  quantity: number;
  portion: Portion;
  unitPrice: number;
}
export interface RestaurantOrder {
  id: string;
  customerName: string;
  table: number;
  items: OrderItem[];
  total: number;
  note: string;
  status: OrderStatus;
  isSample: boolean;
}
type NewOrder = Omit<RestaurantOrder, "id" | "status" | "isSample">;

const sampleOrders: RestaurantOrder[] = [
  {
    id: "sample-table-4",
    customerName: "Guest",
    table: 4,
    items: [{ dishId: "chicken-tawa", name: "Chicken Tawa", quantity: 2, portion: "single", unitPrice: 400 }],
    total: 800,
    note: "Mild spice, please.",
    status: "New",
    isSample: true,
  },
  {
    id: "sample-table-7",
    customerName: "Guest",
    table: 7,
    items: [
      { dishId: "veg-fried-rice", name: "Veg Fried Rice", quantity: 1, portion: "single", unitPrice: 210 },
      { dishId: "espresso", name: "Espresso", quantity: 2, portion: "single", unitPrice: 100 },
    ],
    total: 410,
    note: "",
    status: "Preparing",
    isSample: true,
  },
];

interface RestaurantContextValue {
  orders: RestaurantOrder[];
  customerOrders: RestaurantOrder[];
  addOrder: (order: NewOrder) => RestaurantOrder;
  updateStatus: (id: string, status: OrderStatus) => void;
}

const RestaurantContext = createContext<RestaurantContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [customerOrders, setCustomerOrders] = useState<RestaurantOrder[]>([]);
  const [orders, setOrders] = useState<RestaurantOrder[]>(sampleOrders);
  const nextOrderNumber = useRef(1);

  const value = useMemo<RestaurantContextValue>(() => ({
    orders,
    customerOrders,
    addOrder(order) {
      const created: RestaurantOrder = {
        ...order,
        id: `PR-${String(nextOrderNumber.current++).padStart(4, "0")}`,
        status: "New",
        isSample: false,
      };
      setCustomerOrders((current) => [...current, created]);
      setOrders((current) => [...current, created]);
      return created;
    },
    updateStatus(id, status) {
      setOrders((current) => {
        return current.map((order) => order.id === id ? { ...order, status } : order);
      });
      setCustomerOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order));
    },
  }), [orders, customerOrders]);

  return <RestaurantContext.Provider value={value}>{children}</RestaurantContext.Provider>;
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (!context) throw new Error("useRestaurant must be used within AppProvider");
  return context;
}
