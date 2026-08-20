const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const products = [
    {
      name: 'Bamboo Flask',
      description: 'Superior formula bamboo flask to keep your drinks fresh and natural.',
      price: 25.0,
      imageUrl: '/product-photos/bamboo-flask-1.jpg',
    },
    {
      name: 'Bamboo Toothbrush Family Pack',
      description: 'Eco-friendly bamboo toothbrushes for the whole family.',
      price: 15.0,
      imageUrl: '/product-photos/bamboo-toothbrush-family-pack-1.jpg',
    },
    {
      name: 'Cane Weave Spice Box',
      description: 'Handcrafted cane weave spice box to keep your spices organized.',
      price: 35.0,
      imageUrl: '/product-photos/cane-weave-spice-box-1.jpg',
    },
    {
      name: 'Coconut Coir Scrub',
      description: 'Natural coconut coir scrub, say goodbye to plastic sponges.',
      price: 8.0,
      imageUrl: '/product-photos/coconut-coir-scrub-1.jpg',
    },
    {
      name: 'Coffee Table Tray',
      description: 'Premium coffee table tray, perfect for serving guests.',
      price: 45.0,
      imageUrl: '/product-photos/coffee-table-tray-1.jpg',
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  await prisma.coupon.create({
    data: {
      code: 'WELCOME10',
      discountPercent: 10.0,
      isActive: true,
    },
  });

  await prisma.letter.create({
    data: {
      sender: 'Alice',
      content: 'Just received my bamboo flask and I completely love it!',
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
