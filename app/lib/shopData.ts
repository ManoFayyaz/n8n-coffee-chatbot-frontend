export const shopData = {
  name: "Bean & Brew",
  tagline: "Freshly brewed coffee, made with love.",
  hours: "Mon-Sun, 7 AM - 8 PM",
  location: "45 Oak Avenue, downtown",
  payment: ["cash", "card", "mobile"],
  extras: ["Free WiFi", "Dairy-free milk options available"],
  promotion: "Buy 5 coffees, get the 6th free (loyalty card)",
  featured: [
        {
          name: "Latte",
          price: 4.50,
          description: "Smooth espresso balanced with steamed milk and a light layer of foam, our most popular pick for a reason.",
          image: "/images/latte.jpg",
        },
        {
          name: "Espresso",
          price: 3.50,
          description: "Bold, concentrated, and no-frills. A rich shot pulled fresh for every order, the way coffee was meant to taste.",
          image: "/images/espresso.jpg",
        },
        {
          name: "Cappuccino",
          price: 4.50,
          description: "Equal parts espresso, steamed milk, and foam, a classic, well-balanced favorite with every sip.",
          image: "/images/cappuccino.jpg",
        },
      ],

  menu: [
    { name: "Espresso", price: 3.50 },
    { name: "Latte", price: 4.50 },
    { name: "Cappuccino", price: 4.50 },
    { name: "Cold Brew", price: 4.00 },
    { name: "Croissant", price: 3.00 },
    { name: "Muffin", price: 3.25 },
  ],
};