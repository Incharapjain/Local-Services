import { Provider } from "@/types/provider";

export const providers: Provider[] = [

  {
    id: "1",
    name: "Ravi Electrician",
    category: "Electrician",
    skills: ["Wiring", "Fan Repair"],
    price: 500,
    rating: 4.5,
    image: "/providers/electrician.jpg",
  },

  {
    id: "2",
    name: "Arjun Electrician",
    category: "Electrician",
    skills: ["Switch Repair"],
    price: 450,
    rating: 4.3,
    image: "/providers/electrician.jpg",
  },

  {
    id: "3",
    name: "Suresh Plumber",
    category: "Plumber",
    skills: ["Pipe Fix"],
    price: 400,
    rating: 4.2,
    image: "/providers/plumber.jpg",
  },

  {
    id: "4",
    name: "Meena Beautician",
    category: "Beautician",
    skills: ["Facial", "Makeup"],
    price: 800,
    rating: 4.8,
    image: "/providers/beautician.jpg",
  },

  {
    id: "5",
    name: "Kiran Carpenter",
    category: "Carpenter",
    skills: ["Furniture Repair"],
    price: 650,
    rating: 4.4,
    image: "/providers/carpenter.jpg",
  },

];