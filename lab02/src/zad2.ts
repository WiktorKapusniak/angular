interface Product {
  id: number;
  name: string;
  price: number;
}
interface DigitalProduct extends Product {
  fileSizeMB: number;
  downloadLink: string;
}
interface PhysicalProduct extends Product {
  weightKg: number;
  dimensions: {
    length: number;
    width: number;
    height: number;
  };
}

const ebook: DigitalProduct = {
  id: 1,
  name: "TypeScript Guide",
  price: 49.99,
  fileSizeMB: 15,
  downloadLink: "https://example.com/download/ts-guide",
};

const chair: PhysicalProduct = {
  id: 2,
  name: "Office Chair",
  price: 199.99,
  weightKg: 12,
  dimensions: {
    length: 60,
    width: 60,
    height: 100,
  },
};

function getProductSummary(product: DigitalProduct | PhysicalProduct): string {
  if ("weightKg" in product) {
    return `Physical Product(${product.name}): id(${product.id}, price:${product.price}), weight in kilo:${product.weightKg}, size: length(${product.dimensions.length}), width(${product.dimensions.width}), heigth(${product.dimensions.height})`;
  } else {
    return `Physical Product(${product.name}): id(${product.id}, price:${product.price}), file size in MB:${product.fileSizeMB}, download link:${product.downloadLink}`;
  }
}

console.log(getProductSummary(ebook));
console.log(getProductSummary(chair));
