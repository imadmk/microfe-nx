import { useParams, Link } from 'react-router-dom';
import styles from './product-detail.module.css';
import appStyles from '../app/app.module.css';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  longDescription: string;
  features: string[];
  specifications: { [key: string]: string };
}

const products: { [key: number]: Product } = {
  1: {
    id: 1,
    name: "Premium Headphones",
    price: 299,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop&q=80",
    description: "High-quality wireless headphones with noise cancellation",
    longDescription: "Experience audio like never before with our premium wireless headphones. Featuring advanced noise cancellation technology, these headphones deliver crystal-clear sound quality whether you're commuting, working, or relaxing at home. The ergonomic design ensures comfort during extended listening sessions.",
    features: ["Active Noise Cancellation", "40-hour Battery Life", "Quick Charge (15min = 3hrs)", "Premium Materials", "Wireless & Wired Options"],
    specifications: {
      "Driver Size": "40mm",
      "Frequency Response": "20Hz - 20kHz",
      "Impedance": "32 Ohms",
      "Weight": "250g",
      "Connectivity": "Bluetooth 5.0, 3.5mm"
    }
  },
  2: {
    id: 2,
    name: "Smart Watch",
    price: 399,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop&q=80",
    description: "Advanced fitness tracking and smart features",
    longDescription: "Stay connected and track your health with our cutting-edge smart watch. Monitor your heart rate, track workouts, receive notifications, and enjoy a vibrant display that's easy to read in any lighting condition. With water resistance and long battery life, it's the perfect companion for your active lifestyle.",
    features: ["Heart Rate Monitoring", "GPS Tracking", "Water Resistant (50m)", "Sleep Tracking", "Smart Notifications"],
    specifications: {
      "Display": "1.4\" AMOLED",
      "Battery Life": "7 days",
      "Water Resistance": "5ATM",
      "Storage": "4GB",
      "Connectivity": "WiFi, Bluetooth, GPS"
    }
  },
  3: {
    id: 3,
    name: "Laptop Stand",
    price: 89,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=600&fit=crop&q=80",
    description: "Ergonomic aluminum laptop stand for better posture",
    longDescription: "Improve your workspace ergonomics with our premium aluminum laptop stand. Designed to elevate your laptop to the optimal viewing angle, reducing neck strain and improving posture. The sleek, minimalist design complements any workspace while providing excellent ventilation for your laptop.",
    features: ["Adjustable Height", "Aluminum Construction", "Universal Compatibility", "Improved Ventilation", "Non-slip Base"],
    specifications: {
      "Material": "Aluminum Alloy",
      "Weight": "1.2kg",
      "Adjustability": "6 positions",
      "Max Load": "10kg",
      "Compatibility": "10-17 inch laptops"
    }
  },
  4: {
    id: 4,
    name: "Wireless Speaker",
    price: 199,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop&q=80",
    description: "Portable speaker with rich, immersive sound",
    longDescription: "Take your music anywhere with our premium portable speaker. Delivering rich, room-filling sound in a compact design, this speaker features advanced drivers and passive radiators for deep bass and clear highs. With weatherproof design and long battery life, it's perfect for any adventure.",
    features: ["360° Sound", "Waterproof (IPX7)", "20-hour Battery", "Voice Assistant", "Multi-device Pairing"],
    specifications: {
      "Drivers": "Dual 50mm + Passive Radiator",
      "Power": "20W RMS",
      "Battery": "20 hours",
      "Range": "30 meters",
      "Water Rating": "IPX7"
    }
  },
  5: {
    id: 5,
    name: "Camera Lens",
    price: 599,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=800&h=600&fit=crop&q=80",
    description: "Professional grade camera lens for stunning photography",
    longDescription: "Capture stunning photos with our professional-grade camera lens. Featuring advanced optics and precision engineering, this lens delivers sharp, clear images with beautiful bokeh. Whether you're shooting portraits, landscapes, or street photography, this versatile lens will elevate your photography to new heights.",
    features: ["Weather Sealed", "Image Stabilization", "Fast Autofocus", "Multi-coating", "Professional Build"],
    specifications: {
      "Focal Length": "85mm",
      "Aperture": "f/1.4 - f/16",
      "Elements": "9 elements in 8 groups",
      "Filter Size": "77mm",
      "Weight": "560g"
    }
  },
  6: {
    id: 6,
    name: "Coffee Maker",
    price: 249,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop&q=80",
    description: "Premium automatic coffee maker with multiple brew options",
    longDescription: "Start your day right with our premium automatic coffee maker. Featuring multiple brewing options and programmable settings, you can enjoy café-quality coffee at home. The thermal carafe keeps your coffee hot for hours, while the built-in grinder ensures maximum freshness in every cup.",
    features: ["Built-in Grinder", "Programmable Timer", "Thermal Carafe", "Multiple Brew Strengths", "Auto Shut-off"],
    specifications: {
      "Capacity": "12 cups",
      "Grinder": "Burr grinder",
      "Carafe": "Thermal stainless steel",
      "Timer": "24-hour programmable",
      "Power": "1400W"
    }
  },
  7: {
    id: 7,
    name: "Mechanical Keyboard",
    price: 159,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800&h=600&fit=crop&q=80",
    description: "Tactile mechanical keyboard for enhanced typing experience",
    longDescription: "Elevate your typing experience with our premium mechanical keyboard. Featuring tactile switches and customizable RGB lighting, this keyboard is perfect for both gaming and professional work. The aircraft-grade aluminum frame ensures durability, while the hot-swappable switches allow for easy customization.",
    features: ["Hot-swappable Switches", "RGB Lighting", "Aluminum Frame", "USB-C Connection", "Programmable Keys"],
    specifications: {
      "Switch Type": "Tactile (Blue)",
      "Layout": "87-key (TKL)",
      "Keycaps": "Double-shot PBT",
      "Frame": "CNC Aluminum",
      "Connection": "USB-C (detachable)"
    }
  },
  8: {
    id: 8,
    name: "Desk Organizer",
    price: 49,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=600&fit=crop&q=80",
    description: "Bamboo desk organizer to keep your workspace tidy",
    longDescription: "Keep your workspace organized and stylish with our sustainable bamboo desk organizer. Featuring multiple compartments for pens, phones, documents, and small accessories, this organizer helps reduce clutter while adding a natural aesthetic to your desk. Made from responsibly sourced bamboo.",
    features: ["Sustainable Bamboo", "Multiple Compartments", "Phone Stand", "Document Holder", "Natural Finish"],
    specifications: {
      "Material": "Bamboo",
      "Dimensions": "30 x 20 x 10 cm",
      "Compartments": "6",
      "Phone Support": "Up to 6.7 inch",
      "Finish": "Natural oil"
    }
  }
};

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products[Number(id)];

  if (!product) {
    return (
      <div className={appStyles.main}>
        <div className={appStyles.section}>
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/product" className={styles.backButton}>← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={appStyles.main}>
      <div className={styles.productDetail}>
        <Link to="/product" className={styles.backButton}>← Back to Products</Link>

        <div className={styles.productContent}>
          <div className={styles.productImageSection}>
            <img
              src={product.image}
              alt={product.name}
              className={styles.productImage}
              style={{ viewTransitionName: `product-image-${product.id}` }}
            />
          </div>

          <div className={styles.productInfoSection}>
            <h1 className={styles.productTitle}>{product.name}</h1>
            <div className={styles.productPrice}>${product.price}</div>
            <p className={styles.productDescription}>{product.longDescription}</p>

            <div className={styles.productFeatures}>
              <h3>Key Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <button className={styles.addToCartButton}>
              Add to Cart
            </button>
          </div>
        </div>

        <div className={styles.specificationsSection}>
          <h3>Specifications</h3>
          <div className={styles.specsGrid}>
            {Object.entries(product.specifications).map(([key, value]) => (
              <div key={key} className={styles.specItem}>
                <span className={styles.specLabel}>{key}:</span>
                <span className={styles.specValue}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;