// Images from public folder - reference directly without imports
const image1 = "/img1.jpg";
const image2 = "/img2.jpg";
const image3 = "/img3.jpg";
const image4 = "/img4.jpg";
const image5 = "/img5.jpg";
const image6 = "/img6.jpg";
const image7 = "/img7.jpg";
const image8 = "/img8.jpg";
const image9 = "/img9.jpg";
const image10 = "/img10.jpg";
const image11 = "/img11.jpg";
const image12 = "/img12.jpg";

const properties = [
  {
    id: 1,
    image: image1,
    price: "RS.56,950,000",
    title: "Elegant Coastal Villa",
    location: "Kitalella, 9043 Ella",
    type: "Villa",
    postcode: "EL9",
    dateAdded: "2025-12-15",
    description:
      "An elegant coastal villa with panoramic ocean views, featuring a spacious terrace and luxurious interiors.",
    longDescription:
      "This stunning coastal villa offers the perfect blend of luxury and tranquility. Perched on a hillside with breathtaking panoramic ocean views, this 4-bedroom, 3-bathroom residence spans 2,800 square feet of meticulously designed living space. The villa features an open-concept layout with floor-to-ceiling windows that flood the interiors with natural light. The gourmet kitchen is equipped with high-end appliances, while the master suite boasts a private balcony overlooking the sea. The expansive terrace is perfect for entertaining, complete with an infinity pool and outdoor dining area. Located in the serene Kitalella area of Ella, this property offers privacy while being just minutes from local amenities.",
    beds: 4,
    baths: 3,
    sqft: 2800,
    images: [image1, image2, image3, image4, image5, image6, image7, image8],
    floorPlan: "/floorplan_villa_1767587157818.png",
  },
  {
    id: 2,
    image: image2,
    price: "RS.61,450,000",
    title: "Beachfront Paradise",
    location: "Kitalella , 9080 Ella",
    type: "House",
    postcode: "EL9",
    dateAdded: "2025-12-20",
    description:
      "A stunning beachfront property with direct access to the sand, perfect for sunbathing and water sports.",
    longDescription:
      "Experience coastal living at its finest in this magnificent 5-bedroom beachfront paradise. This 3,500 square foot residence offers direct beach access and unobstructed ocean views from every room. The property features a modern open-plan design with a gourmet kitchen, spacious living areas, and a master suite with a private oceanfront balcony. Four additional bedrooms provide ample space for family and guests. The outdoor area includes a private beach cabana, outdoor shower, and landscaped gardens. Perfect for water sports enthusiasts and beach lovers, this property combines luxury with the ultimate beach lifestyle.",
    beds: 5,
    baths: 4,
    sqft: 3500,
    images: [image2, image5, image1, image9, image7, image4, image6, image8],
    floorPlan: "/floorplan_house_1767587190663.png",
  },
  {
    id: 3,
    image: image3,
    price: "RS.65,850,000",
    title: "The Pinnacle Ella",
    location: "The mountain heavens,90090 Ella",
    type: "Apartment",
    postcode: "EL9",
    dateAdded: "2025-11-28",
    description:
      "A modern loft in the heart of the city, featuring high ceilings and an open floor plan with stylish finishes.",
    longDescription:
      "The Pinnacle Ella represents the epitome of mountain living with modern luxury. This 3-bedroom, 2-bathroom apartment spans 2,000 square feet and features soaring ceilings, floor-to-ceiling windows, and an open-concept design. The contemporary kitchen boasts premium appliances and custom cabinetry. The living area opens onto a private balcony with stunning mountain views. Located in the exclusive mountain heavens area, residents enjoy access to hiking trails, wellness facilities, and a vibrant community. This property is perfect for those seeking a sophisticated mountain retreat.",
    beds: 3,
    baths: 2,
    sqft: 2000,
    images: [image3, image4, image5, image7, image6, image1, image9, image10],
    floorPlan: "/floorplan_apartment_1767587173258.png",
  },
  {
    id: 4,
    image: image4,
    price: "RS.10,100,000",
    title: "Arabella on Boossa House",
    location: "39 Galle Road, 80280 Galle",
    type: "House",
    postcode: "GA8",
    dateAdded: "2025-12-01",
    description:
      "A charming retreat nestled in the mountains, offering breathtaking views and a cozy fireplace for winter nights.",
    longDescription:
      "Arabella on Boossa House is a charming 4-bedroom, 3.5-bathroom residence that perfectly blends traditional architecture with modern comfort. Spanning 3,200 square feet, this home features a warm and inviting interior with hardwood floors, a stone fireplace, and large windows framing mountain vistas. The gourmet kitchen includes a breakfast nook, while the master suite offers a spa-like bathroom and private sitting area. Three additional bedrooms provide flexibility for family or guests. The property includes a landscaped garden, covered porch, and outdoor entertaining area. Located on Galle Road, it offers easy access to coastal attractions while maintaining a peaceful mountain setting.",
    beds: 4,
    baths: 3.5,
    sqft: 3200,
    images: [image4, image2, image10, image5, image3, image12, image7, image8],
    floorPlan: "/floorplan_house_1767587190663.png",
  },
  {
    id: 5,
    image: image5,
    price: "RS.10,800,000",
    title: "Smart Luxury Home",
    location: "4 Subadrarama Road, 80000 Galle",
    type: "House",
    postcode: "GA8",
    dateAdded: "2025-12-10",
    description:
      "A state-of-the-art smart home with cutting-edge technology and eco-friendly features, designed for modern living.",
    longDescription:
      "This exceptional Smart Luxury Home represents the future of residential living. Spanning 4,500 square feet with 6 bedrooms and 5 bathrooms, this property is equipped with the latest home automation technology, including smart lighting, climate control, security systems, and energy management. The home features solar panels, rainwater harvesting, and energy-efficient appliances. The open-concept design includes a chef's kitchen with smart appliances, a home theater, gym, and home office. The master suite is a private sanctuary with a spa bathroom and smart controls. The outdoor area features an infinity pool, outdoor kitchen, and landscaped gardens. Located on Subadrarama Road in Galle, this home offers sustainable luxury living.",
    beds: 6,
    baths: 5,
    sqft: 4500,
    images: [image5, image8, image4, image7, image10, image1, image6, image9],
    floorPlan: "/floorplan_villa_1767587157818.png",
  },
  {
    id: 6,
    image: image6,
    price: "RS.70,000,000",
    title: "Jungle Beach Residence",
    location: "Jungle Beach Road Rumassala, 80000 Galle",
    type: "Villa",
    postcode: "GA8",
    dateAdded: "2025-11-15",
    description:
      "A family-friendly haven with a large backyard, perfect for kids and pets, located in a quiet neighborhood.",
    longDescription:
      "Nestled in the lush Rumassala jungle with direct beach access, this unique 3-bedroom, 2-bathroom villa offers 2,550 square feet of tropical paradise. The property seamlessly blends indoor and outdoor living with large sliding doors opening to a private garden and pool. The residence features natural materials, high ceilings, and abundant natural light. The family-friendly layout includes a spacious living area, modern kitchen, and three comfortable bedrooms. The large backyard is perfect for children and pets, with mature trees providing shade and privacy. Located on Jungle Beach Road, residents enjoy the rare combination of jungle and beach living, with easy access to Galle's historic fort and amenities.",
    beds: 3,
    baths: 2,
    sqft: 2550,
    images: [image6, image10, image4, image5, image7, image1, image8, image9],
    floorPlan: "/floorplan_villa_1767587157818.png",
  },
  {
    id: 7,
    image: image7,
    price: "RS.50,720,000",
    title: "Ceylon Olive Galle Residence",
    location: "890 Suburban Lane, Santa Monica",
    type: "House",
    postcode: "SM9",
    dateAdded: "2025-12-05",
    description:
      "A cozy cottage retreat with a charming garden, ideal for relaxing weekends and family gatherings.",
    longDescription:
      "Ceylon Olive Galle Residence is a charming 3-bedroom, 2-bathroom cottage-style home offering 2,500 square feet of comfortable living space. This property features a warm and inviting interior with exposed beams, a stone fireplace, and large windows overlooking the beautifully landscaped garden. The country-style kitchen opens to a dining area perfect for family meals. The master bedroom includes an en-suite bathroom, while two additional bedrooms share a well-appointed bathroom. The highlight is the expansive garden with mature olive trees, flower beds, and a covered patio ideal for outdoor dining and entertaining. Located in a peaceful suburban setting, this home offers a tranquil retreat while being close to urban amenities.",
    beds: 3,
    baths: 2,
    sqft: 2500,
    images: [image7, image5, image12, image4, image1, image6, image8, image9],
    floorPlan: "/floorplan_house_1767587190663.png",
  },
  {
    id: 8,
    image: image8,
    price: "RS.80,740,000",
    title: "Shangri-la Residence",
    location: "1 Galle road, Colombo 02",
    type: "Apartment",
    postcode: "CO2",
    dateAdded: "2025-12-18",
    description:
      "A stylish family home with modern amenities and a spacious layout, perfect for entertaining guests.",
    longDescription:
      "The Shangri-la Residence is a sophisticated 3-bedroom, 2-bathroom apartment located in the heart of Colombo. Spanning 2,400 square feet, this modern residence features floor-to-ceiling windows with stunning city and ocean views. The open-concept living and dining area is perfect for entertaining, while the gourmet kitchen features premium appliances and sleek finishes. The master suite includes a walk-in closet and luxurious bathroom. Two additional bedrooms offer flexibility for family or home office use. Building amenities include a rooftop pool, fitness center, and 24-hour security. Located on prestigious Galle Road, residents enjoy easy access to shopping, dining, and business districts.",
    beds: 3,
    baths: 2,
    sqft: 2400,
    images: [image8, image3, image4, image5, image7, image9, image1, image10],
    floorPlan: "/floorplan_apartment_1767587173258.png",
  },
  {
    id: 9,
    image: image9,
    price: "RS.80,760,000",
    title: "Hilton Residence",
    location: "8 Galle road, Colombo 03",
    type: "Apartment",
    postcode: "CO3",
    dateAdded: "2025-11-20",
    description:
      "A chic suburban retreat with a contemporary design, featuring a large deck for outdoor entertaining.",
    longDescription:
      "Hilton Residence offers contemporary urban living in a prime Colombo location. This chic 3-bedroom, 2-bathroom apartment features 2,150 square feet of thoughtfully designed space with modern finishes throughout. The open-plan living area flows seamlessly to a large private deck, perfect for outdoor entertaining and enjoying city views. The designer kitchen includes high-end appliances and custom cabinetry. The master bedroom features an en-suite bathroom and private balcony access. Two additional bedrooms provide versatile space for family or guests. Building amenities include concierge service, gym, and secure parking. Located on Galle Road in Colombo 03, residents are steps from fine dining, shopping, and cultural attractions.",
    beds: 3,
    baths: 2,
    sqft: 2150,
    images: [image9, image4, image7, image5, image11, image1, image6, image8],
    floorPlan: "/floorplan_apartment_1767587173258.png",
  },
  {
    id: 10,
    image: image10,
    price: "RS.78,000,000",
    title: "Marino Family Residence",
    location: "12 Galle road, Colombo 04",
    type: "House",
    postcode: "CO4",
    dateAdded: "2025-12-22",
    description:
      "An elegant family residence with spacious living areas and a beautifully landscaped yard, perfect for family life.",
    longDescription:
      "Marino Family Residence is an elegant 3-bedroom, 2-bathroom home designed for modern family living. Spanning 2,850 square feet, this property features spacious living areas with high ceilings and abundant natural light. The gourmet kitchen includes a large island and opens to a family room with fireplace. The master suite offers a luxurious bathroom and walk-in closet. Two additional bedrooms provide flexibility for family or guests. The beautifully landscaped yard includes a patio, lawn area, and mature gardens perfect for children to play. Located on Galle Road in Colombo 04, this residence offers a perfect balance of suburban tranquility and urban convenience, with excellent schools and shopping nearby.",
    beds: 3,
    baths: 2,
    sqft: 2850,
    images: [image10, image12, image4, image5, image7, image8, image3, image1],
    floorPlan: "/floorplan_house_1767587190663.png",
  },
  {
    id: 11,
    image: image11,
    price: "RS.80,000,000",
    title: "One Galle Face Residence",
    location: "5 Galle road, Colombo 03",
    type: "Apartment",
    postcode: "CO3",
    dateAdded: "2025-11-10",
    description:
      "A charming craftsman home with original woodwork and a welcoming front porch, ideal for family gatherings.",
    longDescription:
      "One Galle Face Residence is a prestigious 3-bedroom, 2-bathroom apartment in one of Colombo's most iconic addresses. This 2,200 square foot residence features craftsman-style details including original woodwork, built-in cabinetry, and classic architectural elements. The open living and dining area flows to a welcoming balcony perfect for entertaining. The updated kitchen maintains period charm while offering modern functionality. The master bedroom includes an en-suite bathroom and city views. Two additional bedrooms provide flexible space for family or guests. Building amenities include a rooftop terrace, gym, and concierge service. Located at the prestigious Galle Face address, residents enjoy oceanfront living in the heart of Colombo's business and entertainment district.",
    beds: 3,
    baths: 2,
    sqft: 2200,
    images: [image11, image1, image4, image5, image7, image8, image3, image6],
    floorPlan: "/floorplan_apartment_1767587173258.png",
  },
  {
    id: 12,
    image: image12,
    price: "RS.65,820,000",
    title: "Cinnamon Residence",
    location: "18 Galle road, Colombo 04",
    type: "Flat",
    postcode: "CO4",
    dateAdded: "2025-12-08",
    description:
      "A spacious family retreat with ample room for everyone, featuring a large backyard and a cozy atmosphere.",
    longDescription:
      "Cinnamon Residence is a spacious 3-bedroom, 2-bathroom flat offering 2,600 square feet of comfortable family living. This property features an open-concept design with generous living and dining areas perfect for family gatherings. The modern kitchen includes ample storage and counter space. The master bedroom offers an en-suite bathroom and balcony access. Two additional bedrooms provide plenty of space for children or guests. The property includes access to a shared backyard and garden area, creating a cozy atmosphere for outdoor activities. Located on Galle Road in Colombo 04, this residence offers excellent value in a prime location with easy access to schools, shopping, and transportation. The building includes secure parking and 24-hour security.",
    beds: 3,
    baths: 2,
    sqft: 2600,
    images: [image12, image5, image3, image4, image8, image1, image7, image9],
    floorPlan: "/floorplan_apartment_1767587173258.png",
  },
];
export default properties;
