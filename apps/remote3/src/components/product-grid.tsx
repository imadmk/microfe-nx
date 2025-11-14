import { Link } from 'react-router-dom';
import styles from './product-grid.module.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Premium Headphones",
    price: 299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&q=80",
    description: "High-quality wireless headphones with noise cancellation"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 399,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop&q=80",
    description: "Advanced fitness tracking and smart features"
  },
  {
    id: 3,
    name: "Laptop Stand",
    price: 89,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop&q=80",
    description: "Ergonomic aluminum laptop stand for better posture"
  },
  {
    id: 4,
    name: "Wireless Speaker",
    price: 199,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop&q=80",
    description: "Portable speaker with rich, immersive sound"
  },
  {
    id: 5,
    name: "Camera Lens",
    price: 599,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400&h=300&fit=crop&q=80",
    description: "Professional grade camera lens for stunning photography"
  },
  {
    id: 6,
    name: "Coffee Maker",
    price: 249,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop&q=80",
    description: "Premium automatic coffee maker with multiple brew options"
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    price: 159,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop&q=80",
    description: "Tactile mechanical keyboard for enhanced typing experience"
  },
  {
    id: 8,
    name: "Desk Organizer",
    price: 49,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop&q=80",
    description: "Bamboo desk organizer to keep your workspace tidy"
  }
];

export function ProductGrid() {
  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <Link
          key={product.id}
          to={`/product/${product.id}`}
          className={styles.productCard}
          style={{ '--product-image': `product-image-${product.id}` } as React.CSSProperties}
        >
          <div className={styles.imageContainer}>
            <img
              src={product.image}
              alt={product.name}
              className={styles.productImage}
            />
          </div>
          <div className={styles.productInfo}>
            <h3 className={styles.productName}>{product.name}</h3>
            <p className={styles.productDescription}>{product.description}</p>
            <div className={styles.productPrice}>${product.price}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default ProductGrid;