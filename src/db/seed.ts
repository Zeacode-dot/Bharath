import * as dotenv from 'dotenv';
import { eq } from 'drizzle-orm';
import { db, pool } from './index.ts';
import { platformSettings, products, productVariants } from './schema.ts';
import { provisionSuperuser } from './auth.ts';

dotenv.config();

async function seed() {
  const catalog = [
    {
      sku: 'BWM-SHOE-001', name: 'Stride Everyday Runner', subtitle: 'Lightweight everyday footwear, built for all-day comfort.',
      category: 'Footwear', subCategory: 'Everyday Shoes', brand: 'B-Mart', hsnCode: '640299', gstRate: 12,
      wholesalePrice: 589, mrp: 999, minOrderQty: 12, unit: 'Pairs', visualType: 'shoe_sport', primaryColor: '#8fa54f',
      tag: 'Bestseller', specsJson: '{"fit":"Regular","upper":"Breathable mesh","sole":"Cushioned EVA"}',
      variants: ['6', '7', '8', '9', '10'].map((size) => ({
        variantSku: `BWM-SHOE-001-${size}`, variantType: 'Size', sizeLabel: size, colorName: 'Olive', colorHex: '#8fa54f', stock: 48,
      })),
    },
    {
      sku: 'BWM-CYCLE-001', name: 'Trail 26 Mountain Cycle', subtitle: 'A sturdy 26-inch multi-speed cycle for every neighbourhood ride.',
      category: 'Cycles', subCategory: 'Mountain Cycles', brand: 'B-Mart', hsnCode: '871200', gstRate: 12,
      wholesalePrice: 6490, mrp: 8990, minOrderQty: 2, unit: 'Pcs', visualType: 'cycle_mtb', primaryColor: '#d98556',
      tag: 'Trade favourite', specsJson: '{"wheel":"26 inch","frame":"Hi-tensile steel","gears":"7 speed"}',
      variants: [
        { variantSku: 'BWM-CYCLE-001-ORANGE', variantType: 'Colour', sizeLabel: '26T', colorName: 'Desert Orange', colorHex: '#d98556', stock: 18 },
        { variantSku: 'BWM-CYCLE-001-GREEN', variantType: 'Colour', sizeLabel: '26T', colorName: 'Forest Green', colorHex: '#526b46', stock: 18 },
      ],
    },
  ];

  for (const item of catalog) {
    const { variants, ...productValues } = item;
    await db.insert(products).values({ ...productValues, isActive: true }).onConflictDoNothing({ target: products.sku });
    const [product] = await db.select().from(products).where(eq(products.sku, item.sku)).limit(1);
    if (!product) throw new Error(`Could not load seeded product ${item.sku}`);

    for (const variant of variants) {
      const { stock, ...variantValues } = variant;
      await db.insert(productVariants).values({
        productId: product.id,
        ...variantValues,
        openingStock: stock,
        stockIn: 0,
        stockOut: 0,
        reservedStock: 0,
        currentStock: stock,
        minStockAlert: Math.max(2, Math.round(stock * 0.2)),
      }).onConflictDoNothing({ target: productVariants.variantSku });
    }
  }

  const [settings] = await db.select({ id: platformSettings.id }).from(platformSettings).limit(1);
  if (!settings) await db.insert(platformSettings).values({});
  if (process.env.SUPERUSER_PASSWORD) {
    await provisionSuperuser();
    console.log('Provisioned the configured B-Mart superuser.');
  } else {
    console.log('SUPERUSER_PASSWORD is not set; admin login has not been provisioned.');
  }
  console.log('Seeded the B-Mart footwear and cycle products.');
}

seed().catch((error) => {
  console.error('Database seed failed:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}).finally(async () => {
  await pool.end();
});
