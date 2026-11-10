export const RESTAURANTS = [
  {
    id: 1,
    name: "City Bites Charcoal & Shinwari Karahi",
    slug: "city-bites-charcoal-karahi-islamabad",
    cuisine: "Pakistani, BBQ & Continental",
    city: "Islamabad",
    area: "F-7 Markaz",
    address: "Plot 18, Block B, Jinnah Super, F-7 Markaz, Islamabad",
    phone: "051-2654321",
    whatsapp: "+923335123456",
    priceLevel: "$$",
    rating: 4.8,
    reviewCount: 240,
    isOpen: true,
    deliveryAvailable: true,
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800",
    openingHours: "12:00 PM - 01:00 AM (Mon - Sun)",
    menuCategories: [
      {
        name: "Shinwari & Handi Special",
        items: [
          { id: 101, name: "Special Mutton Shinwari Karahi (1 KG)", desc: "Fresh lamb tender cuts prepared with organic dumba fat, fresh black pepper, and whole green chilies.", price: 3400 },
          { id: 102, name: "Chicken Makhni Handi (Boneless)", desc: "Creamy boneless breast chicken simmered in rich butter sauce and kasuri methi.", price: 1850 },
          { id: 103, name: "Desi Ghee Murgh Karahi (Full)", desc: "Cooked in authentic village desi ghee with fresh diced tomatoes and ginger juliennes.", price: 2100 }
        ]
      },
      {
        name: "Charcoal BBQ Grill",
        items: [
          { id: 104, name: "Chicken Reshmi Kebab (4 Pcs)", desc: "Silky melt-in-mouth chicken kebabs with coriander, green chilies, and special spices.", price: 850 },
          { id: 105, name: "Mutton Chops Charcoal Grilled (6 Pcs)", desc: "Juicy marinated mutton ribs grilled to smoky perfection on charcoal.", price: 2200 },
          { id: 106, name: "Fish Tikka (Winter Special)", desc: "Boneless freshwater Rahu fish fillets marinated in tandoori spices and lemon.", price: 1600 }
        ]
      },
      {
        name: "Tandoor & Drinks",
        items: [
          { id: 107, name: "Garlic Butter Roghani Naan", desc: "Freshly baked tandoori naan coated in melted butter and toasted sesame seeds.", price: 120 },
          { id: 108, name: "Fresh Mint & Lemon Glacier Cooler", desc: "Refreshing crushed ice drink with wild mint and fresh lemon juice.", price: 380 }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Haveli Restaurant - Fort View",
    slug: "haveli-restaurant-lahore",
    cuisine: "Traditional Mughal & Pakistani",
    city: "Lahore",
    area: "Old Anarkali / Food Street",
    address: "Badshahi Mosque View, Fort Road Food Street, Lahore",
    phone: "042-37637864",
    whatsapp: "+923004561234",
    priceLevel: "$$$",
    rating: 4.9,
    reviewCount: 480,
    isOpen: true,
    deliveryAvailable: false,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    openingHours: "05:00 PM - 02:00 AM (Mon - Sun)",
    menuCategories: [
      {
        name: "Mughlai Delicacies",
        items: [
          { id: 201, name: "Mutton Dum Biryani Special", desc: "Long-grain aged basmati rice layered with aromatic saffron and tender mutton.", price: 1650 },
          { id: 202, name: "Murgh Musallam", desc: "Whole roasted spring chicken stuffed with spiced dry fruits and boiled egg.", price: 2600 }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Burger Lab Gourmet Express",
    slug: "burger-lab-clifton-karachi",
    cuisine: "Smashed Burgers, Wings & Shakes",
    city: "Karachi",
    area: "Clifton Block 2",
    address: "Near Bilawal Chowrangi, Clifton, Karachi",
    phone: "021-111112222",
    whatsapp: "+923218881122",
    priceLevel: "$$",
    rating: 4.6,
    reviewCount: 195,
    isOpen: true,
    deliveryAvailable: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    openingHours: "01:00 PM - 03:00 AM (Mon - Sun)",
    menuCategories: [
      {
        name: "Smashed Beef Burgers",
        items: [
          { id: 301, name: "The Doppler Beef Burger", desc: "Double smashed prime beef patties, melted cheddar, crisp onion rings, and secret lab sauce.", price: 1190 },
          { id: 302, name: "Smoky Dynamite Chicken", desc: "Crispy fried chicken breast dipped in blazing spicy honey chili glaze.", price: 950 }
        ]
      }
    ]
  }
];
