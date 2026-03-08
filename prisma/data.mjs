import bcrypt from "bcryptjs";

export const users = [
  {
    id: "d9e8c464-9b24-4ba1-b6a1-cb9ce4c6198f",
    email: "alice@example.com",
    password: bcrypt.hashSync("123456"),
    fullName: "Alice Wonderland",
    isActive: true,
    roles: ["admin"],
  },
  {
    id: "27685675-0d2d-45db-99ff-bc15de114dfc",
    email: "bob@example.com",
    password: bcrypt.hashSync("123456"),
    fullName: "Bob Builder",
    isActive: true,
    roles: ["user"],
  },
];

export const houses = [
  {
    id: "21f9fbda-4bd8-4b77-abca-2aa190363775",
    title: "Cozy Beachfront Cottage",
    price: 350000,
    description: "A charming cottage right on the beach.",
    slug: "cozy-beachfront-cottage",
    location: "Miami, FL",
    rooms: 2,
    bathrooms: 1,
    squareMeters: 80,
    tags: ["beach", "cozy"],
    userId: "d9e8c464-9b24-4ba1-b6a1-cb9ce4c6198f",
  },
  {
    id: "bbb8add2-9c3f-462e-bab9-a61d38807905",
    title: "Modern City Apartment",
    price: 500000,
    description: "A sleek apartment in the heart of downtown.",
    slug: "modern-city-apartment",
    location: "New York, NY",
    rooms: 1,
    bathrooms: 1,
    squareMeters: 60,
    tags: ["city", "modern"],
    userId: "27685675-0d2d-45db-99ff-bc15de114dfc",
  },
];

export const houseImages = [
  {
    url: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
    houseId: "21f9fbda-4bd8-4b77-abca-2aa190363775",
  },
  {
    url: "https://res.cloudinary.com/demo/image/upload/sample2.jpg",
    houseId: "bbb8add2-9c3f-462e-bab9-a61d38807905",
  },
];
