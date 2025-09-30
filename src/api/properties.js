const mockProperties = [
  {
    id: 1,
    title: "Luxury Apartment",
    location: "New York, USA",
    beds: 8,
    baths: 4,
    sqft: "1,767",
    rooms: 6,
    price: 629000,
    image: "/assets/images/frame_22.png",
    gallery: [
      "/assets/images/frame_22.png",
      "/assets/images/frame_48.png",
      "/assets/images/rectangle_14.png",
      "/assets/images/rectangle_15.png",
      "/assets/images/rectangle_27.png",
    ],
    details: {
      type: "Single Family Residence",
      built: 2004,
      lotAcres: 0.44,
      lotMetres: 316500,
      pricePerSqft: 83,
      hoa: 10,
    },
    description: `Welcome to this beautifully upgraded single-story home in the heart of the Sun City Summerlin! This is 4 Bedroom, 4 bathroom gem features an open floor plan that’s perfect for entertaining. The spacious kitchen boasts and oversized island, stainless steel appliance and plenty of cabinet spaces-ideal for any home chef. Enjoy cosy evenings by the fireplace in the inviting room. You will love the upgraded flooring throughout, as well as the modern finishes in both bathrooms. The large backyard is a private Oasis with stylish pavers and room to relax or entertain, plus 2- car garage adds convenience and extra storage. All located in the.........`,
    agent: {
      name: "Carolina Christopher Moore",
      phone: "(205) 473-4783",
      email: "Carolinachristophermoore@gmail.com",
    },
  },
  {
    id: 2,
    title: "Modern Villa",
    location: "Los Angeles, USA",
    beds: 6,
    baths: 5,
    sqft: "2,500",
    rooms: 7,
    price: 850000,
    image: "/assets/images/frame_22_1.png",
    gallery: [
      "/assets/images/frame_22_1.png",
      "/assets/images/rectangle_14.png",
      "/assets/images/rectangle_15.png",
      "/assets/images/rectangle_27.png",
      "/assets/images/rectangle_29.png",
    ],
    details: {
      type: "Modern Villa",
      built: 2018,
      lotAcres: 0.75,
      lotMetres: 300000,
      pricePerSqft: 120,
      hoa: 50,
    },
    description: `Experience luxury living in this stunning modern villa. Boasting expansive living areas, state-of-the-art amenities, and breathtaking views. Perfect for entertaining and family life.`,
    agent: {
      name: "David Lee",
      phone: "(310) 555-1234",
      email: "david.lee@example.com",
    },
  },
  {
    id: 3,
    title: "Cozy Family Home",
    location: "Chicago, USA",
    beds: 4,
    baths: 3,
    sqft: "1,800",
    rooms: 5,
    price: 450000,
    image: "/assets/images/frame_22_2.png",
    gallery: [
      "/assets/images/frame_22_2.png",
      "/assets/images/rectangle_15.png",
      "/assets/images/rectangle_27.png",
      "/assets/images/rectangle_29.png",
      "/assets/images/rectangle_30.png",
    ],
    details: {
      type: "Single Family Home",
      built: 1995,
      lotAcres: 0.25,
      lotMetres: 100000,
      pricePerSqft: 90,
      hoa: 0,
    },
    description: `A charming and cozy family home located in a quiet, friendly neighborhood. Features a spacious backyard, updated kitchen, and easy access to local schools and parks.`,
    agent: {
      name: "Sarah Johnson",
      phone: "(773) 123-4567",
      email: "sarah.j@example.com",
    },
  },
  {
    id: 4,
    title: "Downtown Loft",
    location: "Miami, USA",
    beds: 3,
    baths: 2,
    sqft: "1,200",
    rooms: 4,
    price: 320000,
    image: "/assets/images/frame_22_3.png",
    gallery: [
      "/assets/images/frame_22_3.png",
      "/assets/images/rectangle_27.png",
      "/assets/images/rectangle_29.png",
      "/assets/images/rectangle_30.png",
      "/assets/images/frame_18.png",
    ],
    details: {
      type: "Condominium",
      built: 2008,
      lotAcres: 0.05,
      lotMetres: 20000,
      pricePerSqft: 260,
      hoa: 250,
    },
    description: `Stylish downtown loft with modern finishes and city views. Ideal for urban living, close to vibrant nightlife, restaurants, and public transport.`,
    agent: {
      name: "Carlos Rodriguez",
      phone: "(305) 987-6543",
      email: "carlos.r@example.com",
    },
  },
  {
    id: 5,
    title: "Suburban House",
    location: "Houston, USA",
    beds: 5,
    baths: 3,
    sqft: "2,100",
    rooms: 6,
    price: 580000,
    image: "/assets/images/rectangle_14.png",
    gallery: [
      "/assets/images/rectangle_14.png",
      "/assets/images/rectangle_29.png",
      "/assets/images/rectangle_30.png",
      "/assets/images/frame_18.png",
      "/assets/images/frame_18_1.png",
    ],
    details: {
      type: "Single Family Home",
      built: 2010,
      lotAcres: 0.3,
      lotMetres: 120000,
      pricePerSqft: 100,
      hoa: 20,
    },
    description: `Spacious suburban house with a large yard, perfect for families. Located in a top-rated school district with easy access to amenities.`,
    agent: {
      name: "Maria Garcia",
      phone: "(713) 234-5678",
      email: "maria.g@example.com",
    },
  },
  {
    id: 6,
    title: "Beachfront Condo",
    location: "San Diego, USA",
    beds: 2,
    baths: 2,
    sqft: "1,100",
    rooms: 3,
    price: 710000,
    image: "/assets/images/rectangle_15.png",
    gallery: [
      "/assets/images/rectangle_15.png",
      "/assets/images/rectangle_30.png",
      "/assets/images/frame_18.png",
      "/assets/images/frame_18_1.png",
      "/assets/images/frame_18_2.png",
    ],
    details: {
      type: "Condominium",
      built: 2015,
      lotAcres: 0.02,
      lotMetres: 8000,
      pricePerSqft: 645,
      hoa: 300,
    },
    description: `Stunning beachfront condo with direct ocean access and panoramic views. Enjoy resort-style living with all the comforts of home.`,
    agent: {
      name: "Robert Davis",
      phone: "(619) 876-5432",
      email: "robert.d@example.com",
    },
  },
  {
    id: 7,
    title: "Mountain Retreat",
    location: "Denver, USA",
    beds: 4,
    baths: 3,
    sqft: "1,900",
    rooms: 5,
    price: 600000,
    image: "/assets/images/rectangle_27.png",
    gallery: [
      "/assets/images/rectangle_27.png",
      "/assets/images/frame_18.png",
      "/assets/images/frame_18_1.png",
      "/assets/images/frame_18_2.png",
      "/assets/images/frame_22.png",
    ],
    details: {
      type: "Cabin/Lodge",
      built: 2000,
      lotAcres: 2.0,
      lotMetres: 800000,
      pricePerSqft: 315,
      hoa: 0,
    },
    description: `Secluded mountain retreat offering peace and tranquility. Perfect for nature lovers, with hiking trails and stunning views right outside your door.`,
    agent: {
      name: "Emily White",
      phone: "(720) 345-6789",
      email: "emily.w@example.com",
    },
  },
  {
    id: 8,
    title: "City Penthouse",
    location: "Seattle, USA",
    beds: 3,
    baths: 3,
    sqft: "1,500",
    rooms: 4,
    price: 950000,
    image: "/assets/images/rectangle_29.png",
    gallery: [
      "/assets/images/rectangle_29.png",
      "/assets/images/frame_18_1.png",
      "/assets/images/frame_18_2.png",
      "/assets/images/frame_22.png",
      "/assets/images/frame_22_1.png",
    ],
    details: {
      type: "Condominium",
      built: 2019,
      lotAcres: 0.01,
      lotMetres: 4000,
      pricePerSqft: 630,
      hoa: 400,
    },
    description: `Luxurious city penthouse with panoramic skyline views. High-end finishes, smart home technology, and exclusive amenities.`,
    agent: {
      name: "Daniel Green",
      phone: "(206) 789-0123",
      email: "daniel.g@example.com",
    },
  },
];

export const fetchProperties = async (page = 1, limit = 6) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginatedProperties = mockProperties.slice(start, end);
      resolve({
        data: paginatedProperties,
        total: mockProperties.length,
        page,
        limit,
      });
    }, 500); // Simulate network delay
  });
};

export const fetchPropertyById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const property = mockProperties.find(p => p.id === parseInt(id));
      if (property) {
        resolve(property);
      } else {
        reject(new Error("Property not found"));
      }
    }, 300); // Simulate network delay
  });
};
