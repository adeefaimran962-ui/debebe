import baby1 from '../assets/images/baby-1.jpg';
import baby2 from '../assets/images/baby-2.jpg';
import baby3 from '../assets/images/baby-3.jpg';
import baby4 from '../assets/images/baby-4.jpg';
import baby5 from '../assets/images/baby-5.jpg';
import babyHatSet from '../assets/images/Baby Hat Set.jpg';
import babyRomper from '../assets/images/Baby Romper.jpg';

import boys1 from '../assets/images/boys-1.jpg';
import boys2 from '../assets/images/boys-2.jpg';
import boys3 from '../assets/images/boys-3.jpg';
import boys4 from '../assets/images/boys-4.jpg';
import boys5 from '../assets/images/boys-5.jpg';
import boysHoodies from '../assets/images/Boys Hoodies.jpg';
import boysJoggers from '../assets/images/Boys Joggers.jpg';
import cardiganSweater from '../assets/images/Cardigan Sweater.jpg';
import cargoShorts from '../assets/images/Cargo Shorts.jpg';

import girls1 from '../assets/images/girls-1.jpg';
import girls2 from '../assets/images/girls-2.jpg';
import girls3 from '../assets/images/girls-3.jpg';
import girls4 from '../assets/images/girls-4.jpg';
import girls5 from '../assets/images/girls-5.jpg';
import girlsBlouse from '../assets/images/Girls Blouse.jpg';
import girlsLeggings from '../assets/images/Girls Leggings.jpg';
import tutuSkirt from '../assets/images/Tutu Skirt.jpg';

import shoes1 from '../assets/images/shoes-1.jpg';
import shoes2 from '../assets/images/shoes-2.jpg';
import shoes3 from '../assets/images/shoes-3.jpg';

import accessories1 from '../assets/images/accessories-1.jpg';
import accessories2 from '../assets/images/accessories-2.jpg';
import accessories3 from '../assets/images/accessories-3.jpg';

import toys1 from '../assets/images/toys-1.jpg';
import toys2 from '../assets/images/toys-2.jpg';
import toys3 from '../assets/images/toys-3.jpg';

export const products = [
  {
    id: 1,
    name: "Soft Cotton Onesie",
    category: "Baby",
    price: 24.99,
    oldPrice: null,
    image: baby1,
    images: [
      baby1,
      baby2,
      baby3
    ],
    sizes: ["Newborn", "0-3M", "3-6M", "6-12M"],
    colors: ["White", "Pink", "Blue"],
    rating: 4.8,
    reviewCount: 24,
    isSale: false,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 15,
    description: "Ultra-soft organic cotton onesie for newborns",
    details: "100% organic cotton. Hypoallergenic. Machine washable."
  },
  {
    id: 2,
    name: "Floral Dress",
    category: "Girls",
    price: 45.99,
    oldPrice: 59.99,
    isBestSeller: true,
    image: girls1,
    images: [
      girls1,
      girls2,
      girls3
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y"],
    colors: ["Pink", "White", "Blue"],
    rating: 4.9,
    reviewCount: 36,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 8,
    description: "Beautiful floral print dress with ruffle details",
    details: "100% cotton lining. Hidden back zipper. Hand wash recommended."
  },
  {
    id: 3,
    name: "Denim Overalls",
    category: "Boys",
    price: 38.99,
    oldPrice: null,
    image: boys1,
    images: [
      boys1,
      boys2,
      boys3
    ],
    sizes: ["1-2Y", "2-4Y", "4-6Y", "6-8Y"],
    colors: ["Blue", "Black"],
    rating: 4.7,
    reviewCount: 18,
    isSale: false,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 12,
    description: "Classic denim overalls with adjustable straps",
    details: "100% denim. Adjustable shoulder straps. Metal snap closures."
  },
  {
    id: 4,
    name: "Knit Baby Set",
    category: "Baby",
    price: 32.99,
    oldPrice: 42.99,
    image: baby2,
    images: [
      baby2,
      baby3,
      baby4
    ],
    sizes: ["Newborn", "0-3M", "3-6M"],
    colors: ["White", "Beige", "Pink"],
    rating: 4.6,
    reviewCount: 15,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 6,
    description: "Cozy knit set for little ones",
    details: "Soft acrylic blend. Button closures. Machine wash gentle."
  },
  {
    id: 5,
    name: "Striped Polo Shirt",
    category: "Boys",
    price: 28.99,
    oldPrice: null,
    image: boys2,
    images: [
      boys2,
      boys3,
      boys4
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y", "8-12Y"],
    colors: ["Blue", "White", "Green"],
    rating: 4.5,
    reviewCount: 12,
    isSale: false,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 20,
    description: "Classic striped polo shirt",
    details: "100% cotton pique. Ribbed collar and cuffs. Machine wash."
  },
  {
    id: 6,
    name: "Tutu Skirt",
    category: "Girls",
    price: 34.99,
    oldPrice: null,
    image: tutuSkirt,
    images: [
      tutuSkirt,
      girls1,
      girls2
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y"],
    colors: ["Pink", "White", "Purple"],
    rating: 4.8,
    reviewCount: 28,
    isSale: false,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 10,
    description: "Fluffy tutu skirt for little dancers",
    details: "Soft tulle layers. Elastic waistband. Hand wash."
  },
  {
    id: 7,
    name: "Baby Romper",
    category: "Baby",
    price: 29.99,
    oldPrice: null,
    image: babyRomper,
    images: [
      babyRomper,
      baby1,
      baby2
    ],
    sizes: ["0-3M", "3-6M", "6-12M", "1-2Y"],
    colors: ["White", "Blue", "Green"],
    rating: 4.7,
    reviewCount: 21,
    isSale: false,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 18,
    description: "Comfortable romper with snap closures",
    details: "100% cotton. Snap leg closures for easy changes. Machine wash."
  },
  {
    id: 8,
    name: "Cargo Shorts",
    category: "Boys",
    price: 26.99,
    oldPrice: 34.99,
    image: cargoShorts,
    images: [
      cargoShorts,
      boys1,
      boys2
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y", "8-12Y"],
    colors: ["Beige", "Green", "Black"],
    rating: 4.4,
    reviewCount: 9,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 14,
    description: "Durable cargo shorts with multiple pockets",
    details: "100% cotton. Multiple functional pockets. Elastic waist."
  },
  {
    id: 9,
    name: "Cardigan Sweater",
    category: "Girls",
    price: 42.99,
    oldPrice: null,
    image: cardiganSweater,
    images: [
      cardiganSweater,
      girls1,
      girls2
    ],
    sizes: ["4-6Y", "6-8Y", "8-12Y"],
    colors: ["Pink", "White", "Beige"],
    rating: 4.9,
    reviewCount: 42,
    isSale: false,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 7,
    description: "Soft knit cardigan with button details",
    details: "Soft wool blend. Button front. Ribbed trim. Dry clean only."
  },
  {
    id: 10,
    name: "Baby Booties",
    category: "Baby",
    price: 18.99,
    oldPrice: null,
    image: baby4,
    images: [
      baby4,
      baby5,
      baby1
    ],
    sizes: ["Newborn", "0-3M", "3-6M"],
    colors: ["White", "Pink", "Blue"],
    rating: 4.6,
    reviewCount: 19,
    isSale: false,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 25,
    description: "Soft booties for tiny feet",
    details: "Soft cotton with leather sole. Non-slip. Hand wash."
  },
  {
    id: 11,
    name: "Graphic Tee",
    category: "Boys",
    price: 22.99,
    oldPrice: null,
    image: boys4,
    images: [
      boys4,
      boys5,
      boys1
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y", "8-12Y"],
    colors: ["White", "Black", "Blue", "Green"],
    rating: 4.5,
    reviewCount: 14,
    isSale: false,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 30,
    description: "Fun graphic t-shirt",
    details: "100% cotton. Screen printed design. Machine wash."
  },
  {
    id: 12,
    name: "Party Dress",
    category: "Girls",
    price: 54.99,
    oldPrice: 69.99,
    image: girls4,
    images: [
      girls4,
      girls5,
      girls1
    ],
    sizes: ["4-6Y", "6-8Y", "8-12Y"],
    colors: ["Pink", "White", "Black"],
    rating: 4.9,
    reviewCount: 31,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 5,
    description: "Elegant party dress for special occasions",
    details: "Satin finish. Lace accents. Hidden back zipper. Dry clean."
  },
  {
    id: 13,
    name: "Baby Blanket",
    category: "Baby",
    price: 35.99,
    oldPrice: null,
    image: baby5,
    images: [
      baby5,
      baby1
    ],
    sizes: ["One Size"],
    colors: ["White", "Pink", "Blue"],
    rating: 4.7,
    reviewCount: 28,
    isSale: false,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 20,
    description: "Soft and cozy blanket for babies",
    details: "100% cotton. Machine washable. Hypoallergenic."
  },
  {
    id: 14,
    name: "Baby Hat Set",
    category: "Baby",
    price: 15.99,
    oldPrice: null,
    image: babyHatSet,
    images: [
      babyHatSet,
      baby1
    ],
    sizes: ["Newborn", "0-3M", "3-6M"],
    colors: ["White", "Beige", "Gray"],
    rating: 4.5,
    reviewCount: 16,
    isSale: false,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 30,
    description: "Cute hat set for little ones",
    details: "Soft cotton blend. Pack of 3. Machine wash."
  },
  {
    id: 15,
    name: "Boys Hoodie",
    category: "Boys",
    price: 32.99,
    oldPrice: 42.99,
    image: boysHoodies,
    images: [
      boysHoodies,
      boys1
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y"],
    colors: ["Blue", "Gray", "Black"],
    rating: 4.6,
    reviewCount: 22,
    isSale: true,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 15,
    description: "Comfortable hoodie for everyday wear",
    details: "Soft fleece. Kangaroo pocket. Machine wash."
  },
  {
    id: 16,
    name: "Boys Joggers",
    category: "Boys",
    price: 24.99,
    oldPrice: null,
    image: boysJoggers,
    images: [
      boysJoggers,
      boys1
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y", "8-12Y"],
    colors: ["Black", "Gray", "Navy"],
    rating: 4.4,
    reviewCount: 18,
    isSale: false,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 25,
    description: "Comfortable jogger pants",
    details: "Soft cotton blend. Elastic waist. Machine wash."
  },
  {
    id: 17,
    name: "Girls Leggings",
    category: "Girls",
    price: 18.99,
    oldPrice: null,
    image: girlsLeggings,
    images: [
      girlsLeggings,
      girls1
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y"],
    colors: ["Pink", "Purple", "Black"],
    rating: 4.7,
    reviewCount: 31,
    isSale: false,
    isNew: false,
    isBestSeller: true,
    inStock: true,
    stock: 35,
    description: "Soft leggings for everyday wear",
    details: "Stretch cotton. Comfortable waistband. Machine wash."
  },
  {
    id: 18,
    name: "Girls Blouse",
    category: "Girls",
    price: 28.99,
    oldPrice: 38.99,
    image: girlsBlouse,
    images: [
      girlsBlouse,
      girls1
    ],
    sizes: ["4-6Y", "6-8Y", "8-12Y"],
    colors: ["White", "Pink", "Blue"],
    rating: 4.8,
    reviewCount: 25,
    isSale: true,
    isNew: true,
    isBestSeller: true,
    inStock: true,
    stock: 12,
    description: "Pretty blouse with ruffle details",
    details: "Soft cotton. Button front. Machine wash gentle."
  },
  {
    id: 19,
    name: "Baby Shoes",
    category: "Shoes",
    price: 22.99,
    oldPrice: null,
    image: shoes1,
    images: [
      shoes1,
      shoes2
    ],
    sizes: ["Newborn", "0-3M", "3-6M", "6-12M"],
    colors: ["White", "Brown", "Black"],
    rating: 4.6,
    reviewCount: 19,
    isSale: false,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stock: 18,
    description: "Soft first walker shoes",
    details: "Soft leather. Non-slip sole. Hand wash."
  },
  {
    id: 20,
    name: "Kids Sneakers",
    category: "Shoes",
    price: 34.99,
    oldPrice: 44.99,
    image: shoes2,
    images: [
      shoes2,
      shoes3
    ],
    sizes: ["4-6Y", "6-8Y", "8-10Y"],
    colors: ["White", "Black", "Pink"],
    rating: 4.7,
    reviewCount: 27,
    isSale: true,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    stock: 14,
    description: "Comfortable everyday sneakers",
    details: "Canvas upper. Rubber sole. Machine wash."
  },
  {
    id: 21,
    name: "Sandals",
    category: "Shoes",
    price: 19.99,
    oldPrice: null,
    image: shoes3,
    images: [
      shoes3,
      shoes1
    ],
    sizes: ["2-4Y", "4-6Y", "6-8Y"],
    colors: ["Brown", "Pink", "White"],
    rating: 4.5,
    reviewCount: 15,
    isSale: false,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stock: 22,
    description: "Summer sandals for kids",
    details: "Leather straps. Adjustable buckle. Wipe clean."
  },
  {
    id: 22,
    name: "Hair Accessories Set",
    category: "Accessories",
    price: 12.99,
    oldPrice: null,
    image: accessories1,
    images: [
      accessories1,
      accessories2
    ],
    sizes: ["One Size"],
    colors: ["Pink", "Purple", "Multi"],
    rating: 4.8,
    reviewCount: 33,
    isSale: false,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stock: 40,
    description: "Cute hair accessories set",
    details: "Pack of 6. Soft materials. Hand wash."
  },
  {
    id: 23,
    name: "Kids Backpack",
    category: "Accessories",
    price: 29.99,
    oldPrice: null,
    image: accessories2,
    images: [
      accessories2,
      accessories3
    ],
    sizes: ["One Size"],
    colors: ["Pink", "Blue", "Black"],
    rating: 4.6,
    reviewCount: 21,
    isSale: false,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    stock: 16,
    description: "Durable backpack for school",
    details: "Water-resistant. Multiple pockets. Wipe clean."
  },
  {
    id: 24,
    name: "Sunglasses",
    category: "Accessories",
    price: 14.99,
    oldPrice: null,
    image: accessories3,
    images: [
      accessories3,
      accessories1
    ],
    sizes: ["One Size"],
    colors: ["Pink", "Blue", "Black"],
    rating: 4.4,
    reviewCount: 12,
    isSale: false,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stock: 28,
    description: "UV protection sunglasses",
    details: "UV400 protection. Durable frame. Wipe clean."
  },
  {
    id: 25,
    name: "Building Blocks Set",
    category: "Toys",
    price: 24.99,
    oldPrice: null,
    image: toys1,
    images: [
      toys1,
      toys2
    ],
    sizes: ["One Size"],
    colors: ["Multi"],
    rating: 4.9,
    reviewCount: 45,
    isSale: false,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stock: 20,
    description: "Educational building blocks",
    details: "50 pieces. Non-toxic. Ages 3+."
  },
  {
    id: 26,
    name: "Plush Teddy Bear",
    category: "Toys",
    price: 19.99,
    oldPrice: null,
    image: toys2,
    images: [
      toys2,
      toys3
    ],
    sizes: ["One Size"],
    colors: ["Brown", "White", "Pink"],
    rating: 4.8,
    reviewCount: 38,
    isSale: false,
    isNew: false,
    isBestSeller: false,
    inStock: true,
    stock: 25,
    description: "Soft and cuddly teddy bear",
    details: "Plush material. Machine wash. All ages."
  },
  {
    id: 27,
    name: "Art Supplies Kit",
    category: "Toys",
    price: 21.99,
    oldPrice: 29.99,
    image: toys3,
    images: [
      toys3,
      toys1
    ],
    sizes: ["One Size"],
    colors: ["Multi"],
    rating: 4.7,
    reviewCount: 29,
    isSale: true,
    isNew: true,
    isBestSeller: false,
    inStock: true,
    stock: 18,
    description: "Complete art supplies kit",
    details: "Crayons, markers, paper. Non-toxic. Ages 4+."
  }
];
