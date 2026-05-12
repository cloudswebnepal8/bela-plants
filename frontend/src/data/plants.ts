export interface Plant {  
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export const plants: Plant[] = [
  // Indoor Plants (5)
  {
    id: 1,
    name: "Snake Plant",
    price: 320,
    category: "indoor-plants",
    image: "https://media.istockphoto.com/id/1302108206/photo/sansevieria-mother-in-laws-tongue-snake-plant-plant-on-a-wooden-background.jpg?s=612x612&w=0&k=20&c=faBFKgFfCxFAfvcZQyqL55pIMqk533Eg8SS8KbpQwHU=",
    description: "Low maintenance indoor plant."
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 350,
    category: "indoor-plants",
    image: "https://media.istockphoto.com/id/1302923231/photo/blooming-white-flowers-spathiphyllum.jpg?s=612x612&w=0&k=20&c=kj5tEEcX3ri9dEeNXY_Wq9KmaEm6bCn1TZLhwVrfyNQ=",
    description: "Beautiful flowering indoor plant."
  },
  {
    id: 3,
    name: "Aloe Vera",
    price: 310,
    category: "indoor-plants",
    image: "https://media.istockphoto.com/id/2189150913/photo/aloe-gel-dropping-from-fresh-aloe-vera-leaf-cut-aloe-vera-plant-at-the-background.jpg?s=1024x1024&w=is&k=20&c=YB4Lfzg4vq4rsxkdolthvMPveFO5EbJOYuLGsUOkLqE=",
    description: "Medicinal succulent plant."
  },
  {
    id: 4,
    name: "Spider Plant",
    price: 330,
    category: "indoor-plants",
    image: "https://media.istockphoto.com/id/1357488052/photo/spider-plant-in-vase.jpg?s=612x612&w=0&k=20&c=AhZrmjeFN6jE88BTXu5bbRO1voBiaxF7qfrP_JHuGEs=",
    description: "Air purifying plant."
  },
  {
    id: 5,
    name: "ZZ Plant",
    price: 360,
    category: "indoor-plants",
    image: "https://media.istockphoto.com/id/1439055504/photo/zamioculcas-with-green-leaves-home-plants-indoor-garden-urban-jungles-home-plant-in-the-window.jpg?s=1024x1024&w=is&k=20&c=JBkn6yxOQu1mhVYE103x40sjUQOXDOmSRyvs6gTaolg=",
    description: "Tolerates low light."
  },

  // Outdoor Plants (5)
  {
    id: 6,
    name: "Rose Plant",
    price: 380,
    category: "outdoor-plants",
    image: "https://media.istockphoto.com/id/1319907279/photo/pink-rose-bush-in-the-evening-sun.jpg?s=612x612&w=0&k=20&c=7T50V4nuSxExME2m-Yz8NiXAnafhbRiqXWBl-pOAu34=",
    description: "Classic garden rose."
  },
  {
    id: 7,
    name: "Hibiscus",
    price: 400,
    category: "outdoor-plants",
    image: "https://media.istockphoto.com/id/123020719/photo/red-fresh-hibiscus-flower.jpg?s=612x612&w=0&k=20&c=KAO-gQPfD9_0Z_msJMCqodT-j3sVMKskOtPscAA7Jxg=",
    description: "Tropical flowering plant."
  },
  {
    id: 8,
    name: "Lavender",
    price: 360,
    category: "outdoor-plants",
    image: "https://media.istockphoto.com/id/1352706660/photo/lavender-flowers-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=XvDnDOKMCJOE7GpRhElkzLOpP3OqWiiYobSRQrjBuGg=",
    description: "Fragrant herb."
  },
  {
    id: 9,
    name: "Bougainvillea",
    price: 420,
    category: "outdoor-plants",
    image: "https://media.istockphoto.com/id/1445145982/photo/close-up-flower-saint-rita-garnet-bougainvillea-buttiana.jpg?s=612x612&w=0&k=20&c=n3e7ue5a2Bx_2MN7uvSXF1OZuWwC-9XEC5NewEP14Y4=",
    description: "Colorful outdoor plant."
  },
  {
    id: 10,
    name: "Jasmine",
    price: 370,
    category: "outdoor-plants",
    image: "https://media.istockphoto.com/id/862596276/photo/white-flowers-of-jasmine-on-white-isolated-background.jpg?s=612x612&w=0&k=20&c=5IW99_6JFmF-siB1m4naAVf7fv6iKhjVZOpJu1KvfOs=",
    description: "Sweet fragrant plant."
  },

  // Flowering (5)
  {
    id: 11,
    name: "Orchid",
    price: 450,
    category: "flowering-plants",
    image: "https://media.istockphoto.com/id/1892666005/photo/blooming-phalaenopsis-orchids-white-purple-pink-flowers-blossom-on-window-sill-close-up-of.jpg?s=612x612&w=0&k=20&c=DEMSvEgCDoOD2wbKcjToCXvbkWxg8DvAoZ5cEBw7m6Q=",
    description: "Elegant flower plant."
  },
  {
    id: 12,
    name: "Sunflower",
    price: 320,
    category: "flowering-plants",
    image: "https://media.istockphoto.com/id/2171469159/photo/bright-sunflower-flower-close-up-of-a-sunflower-in-full-bloom-creating-a-natural-abstract.jpg?s=612x612&w=0&k=20&c=kINw87e6bRZ-bth3C8snj2OfqoWyDVjEwcIP4qlymj0=",
    description: "Bright yellow flower."
  },
  {
    id: 13,
    name: "Tulip",
    price: 340,
    category: "flowering-plants",
    image: "https://media.istockphoto.com/id/148346598/photo/amazing-multicolored-tulips-against-a-blue-sky.jpg?s=612x612&w=0&k=20&c=_dMBfZVBGT_lNhflcOBhqQZ1lHZwijfTcvE8HOhBMEU=",
    description: "Seasonal flowering plant."
  },
  {
    id: 14,
    name: "Daisy",
    price: 310,
    category: "flowering-plants",
    image: "https://media.istockphoto.com/id/166017058/photo/daisy-meadow.jpg?s=612x612&w=0&k=20&c=scMY-tiSTyXyAtAWTtbxutCbowDqIpqZ_LdVuJScqCg=",
    description: "Simple and elegant."
  },
  {
    id: 15,
    name: "Marigold",
    price: 300,
    category: "flowering-plants",
    image: "https://media.istockphoto.com/id/507305446/photo/marigolds.jpg?s=612x612&w=0&k=20&c=iaR0LIlc8ll58c517IMJXmltWFOybR7T4oKfVt83LIY=",
    description: "Bright orange flower."
  },

  // Seeds (5)
  { id: 16, name: "Tomato Seeds", price: 320, category: "seeds", 
    image: "https://media.istockphoto.com/id/959697362/photo/old-farmer-planting-tomatoes-seedling-in-organic-garden.jpg?s=612x612&w=0&k=20&c=oCUxgNfyKOyNaZDixRz2-idO7xwkhlgCh2nY9N8Kh9U=", 
    description: "Grow fresh tomatoes." },    
  { id: 17, name: "Basil Seeds", price: 310, category: "seeds", 
    image: "https://media.istockphoto.com/id/1012526490/photo/lemon-basil-seeds-in-wooden-spoon-and-soak-in-water.jpg?s=612x612&w=0&k=20&c=jjpDs6-Duw4-SUrmxKFP8HhuCYEsfL3QeeZJ3w2deOo=", 
    description: "Herbal seeds." },
  { id: 18, name: "Chili Seeds", price: 330, category: "seeds", 
    image: "https://media.istockphoto.com/id/1380563003/photo/woman-hand-holds-seeds-in-hand-close-up-planting-seeds-gardening-sowing-seeds-in-pots-sow.jpg?s=612x612&w=0&k=20&c=a5VwhpkW-6a5qvaM6JGfeTbxPAVGG0DKe42zRQnD0lU=", 
    description: "Spicy chili plant." },
  { id: 19, name: "Coriander Seeds", price: 340, category: "seeds", 
    image: "https://media.istockphoto.com/id/508457072/photo/coriander-powder-aromatic-ingredients-on-rustic-wooden-table.jpg?s=612x612&w=0&k=20&c=LMk03D8ZZTBnlzfj__oJ9d4Q80K0h9bmEHZX25xjXPw=", 
    description: "Kitchen herb." },
  { id: 20, name: "Spinach Seeds", price: 310, category: "seeds", 
    image: "https://media.istockphoto.com/id/969875090/photo/superfood-salad-bowl-mixed-leaf-salad-with-beetroot-pumpkin-with-creamy-avocado-dressing.jpg?s=612x612&w=0&k=20&c=U2d2CLBbelabLu8-i-GgljOLltkIPk94H9tNDrOchSs=", 
    description: "Leafy green vegetable." },

  // Pots (3)
  { id: 21, name: "Clay Pot", price: 360, category: "pots", image: "https://media.istockphoto.com/id/639487044/photo/hands-of-a-potter-creating-an-earthen-jar.jpg?s=612x612&w=0&k=20&c=gCVqR1YvUT6qZhazjpNNGzlpgh_sQQJNzXNsh0ZZEh0=", description: "Traditional clay pot." },
  { id: 22, name: "Ceramic Pot", price: 380, category: "pots", image: "https://media.istockphoto.com/id/1380361370/photo/decorative-banana-plant-in-concrete-vase-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=eYADMQ9dXTz1mggdfn_exN2gY61aH4fJz1lfMomv6o4=", description: "Stylish ceramic pot." },
  { id: 23, name: "Hanging Pot", price: 370, category: "pots", image: "https://media.istockphoto.com/id/1136893780/photo/baskets-of-hanging-petunia-flowers-on-balcony-petunia-flower-in-ornamental-plant.jpg?s=612x612&w=0&k=20&c=tTIsyIdXHUM63hBw2iaymeZX4J22HjM6rHy5to44vF4=", description: "Perfect for balconies." },

  // Fertilizers (2)
  { id: 24, name: "Organic Fertilizer", price: 350, category: "fertilizers", image: "https://media.istockphoto.com/id/1760006676/photo/close-up-of-a-farmers-hand-examinng-dirt-in-a-romaine-lettuce-field.jpg?s=612x612&w=0&k=20&c=kAPxxfLgENMugv_8cVfHUMEk9lbbFVKhppbX9G8OnfI=", description: "Natural fertilizer." },
  { id: 25, name: "Liquid Fertilizer", price: 360, category: "fertilizers", image: "https://media.istockphoto.com/id/908008550/photo/watering-with-fertilizers-of-young-vegetable-shoots-pepper-seedlings-in-open-ground.jpg?s=612x612&w=0&k=20&c=ypwpi5KSTng_Nccrs1XOhZjVEbanWv_-tItZEeDRqHw=", description: "Boost plant growth." },
  { id: 26, name: "Wooden Stand", price: 400, category: "accessories", image: "https://media.istockphoto.com/id/908008550/photo/watering-with-fertilizers-of-young-vegetable-shoots-pepper-seedlings-in-open-ground.jpg?s=612x612&w=0&k=20&c=ypwpi5KSTng_Nccrs1XOhZjVEbanWv_-tItZEeDRqHw=", description: "Elevate your plants." },
  { id: 27, name: "Pruner", price: 330, category: "accessories", image: "https://media.istockphoto.com/id/908008550/photo/watering-with-fertilizers-of-young-vegetable-shoots-pepper-seedlings-in-open-ground.jpg?s=612x612&w=0&k=20&c=ypwpi5KSTng_Nccrs1XOhZjVEbanWv_-tItZEeDRqHw=", description: "Essential for plant care." },
  { id: 28, name: "Coco Moss Stick", price: 310, category: "accessories", image: "https://assets.iamthegardener.com/storage/products/thumbnail/64a10bf77d51b.png", description: "Support for climbing plants." },
];