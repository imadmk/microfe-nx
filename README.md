# 🚀 Microfrontend NX Workspace

A modern microfrontend architecture built with **Nx**, **Module Federation**, and **React**. This project demonstrates how to build scalable, federated applications with shared components and independent deployment capabilities.

<a alt="Nx logo" href="https://nx.dev" target="_blank" rel="noreferrer"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="45"></a>

## 🏗️ Architecture

This workspace contains multiple federated applications:

- **`host`** - Main shell application that consumes remote modules
- **`remote3`** - Standalone microfrontend with product catalog and routing
- **`shell`**, **`remote1`**, **`remote2`** - Additional federated applications for learning

### 🎯 Remote3 Features

Remote3 is a complete e-commerce-style microfrontend featuring:
- **Product Grid**: 8 beautifully designed product cards
- **Product Details**: Detailed product pages with specifications
- **React Router**: Client-side routing with smooth navigation
- **View Transitions**: Smooth image transitions between pages
- **Responsive Design**: Mobile-first approach with modern CSS
- **Component Showcase**: Interactive button gallery and nature carousel

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- pnpm (recommended package manager)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd microfe-nx

# Install dependencies
pnpm install
```

### Development

#### Run the Host Application
```bash
npx nx serve host
```
The host app will be available at `http://localhost:4200`

#### Run Remote3 Independently
```bash
npx nx serve remote3
```
Remote3 will be available at `http://localhost:4204`

#### Run All Applications
```bash
# Start all remotes and host
npx nx run-many --target=serve --projects=remote1,remote2,remote3,shell,host
```

### Production Build

```bash
# Build all applications
npx nx run-many --target=build --all

# Build specific application
npx nx build remote3
npx nx build host
```

## 📁 Project Structure

```
apps/
├── host/                 # Main shell application
├── remote3/             # E-commerce microfrontend
│   ├── src/
│   │   ├── app/         # Main app component with routing
│   │   ├── components/  # Reusable components
│   │   │   ├── home.tsx           # Home page component
│   │   │   ├── product-grid.tsx   # Product catalog
│   │   │   ├── product-detail.tsx # Product detail pages
│   │   │   ├── remote-button.tsx  # Interactive button showcase
│   │   │   └── nature-carousel.tsx # Image carousel
│   │   └── bootstrap.tsx
│   └── module-federation.config.ts
├── shell/               # Alternative shell
├── remote1/            # Demo remote app
└── remote2/            # Demo remote app
```

## 🛠️ Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Rspack with Module Federation
- **Styling**: CSS Modules with modern CSS features
- **Routing**: React Router DOM
- **Monorepo**: Nx workspace
- **Package Manager**: pnpm
- **Testing**: Jest + Testing Library
- **E2E Testing**: Playwright/Cypress

## 🔧 Available Commands

### Development
```bash
# Serve applications
npx nx serve <app-name>
npx nx serve remote3
npx nx serve host

# Watch mode for development
npx nx serve remote3 --watch
```

### Building
```bash
# Build for production
npx nx build <app-name>
npx nx build remote3 --prod

# Build all projects
npx nx run-many --target=build --all
```

### Testing
```bash
# Run unit tests
npx nx test <app-name>
npx nx test remote3

# Run e2e tests
npx nx e2e <app-name>-e2e
npx nx e2e remote3-e2e

# Run tests for all projects
npx nx run-many --target=test --all
```

### Code Quality
```bash
# Lint code
npx nx lint <app-name>
npx nx lint remote3

# Type checking
npx nx typecheck <app-name>
```

## 🎨 Module Federation

Each remote application exposes components that can be consumed by the host:

### Remote3 Exports
- `./Module` - Main application component
- `./RemoteButton` - Interactive button showcase
- `./NatureCarousel` - Image carousel component

### Configuration
Module Federation is configured in `module-federation.config.ts` for each application.

## 📱 Features Showcase

### Remote3 Application

#### 🛍️ Product Catalog
- Grid layout with 8 premium products
- Hover effects and smooth transitions
- Responsive design for all devices
- Click to navigate to product details

#### 📄 Product Details
- Comprehensive product information
- Technical specifications
- Key features with checkmarks
- Smooth image transitions using View Transitions API
- Back navigation to product grid

#### 🎨 Component Gallery
- Interactive button showcase with multiple variants
- Nature-themed image carousel with auto-play
- Technical details and architecture information

## 🔍 Development Tools

### Nx Console
Install the Nx Console extension for VS Code to get enhanced developer experience:
- Visual project graph
- Generate code with UI
- Run tasks from the sidebar

[Install Nx Console](https://nx.dev/getting-started/editor-setup)

### Useful Commands
```bash
# Visualize project dependencies
npx nx graph

# Generate new components
npx nx g @nx/react:component my-component --project=remote3

# Show project details
npx nx show project remote3

# List available generators
npx nx list @nx/react
```

## 🚀 Deployment

Each application can be deployed independently:

1. **Build the application**: `npx nx build <app-name>`
2. **Deploy the `dist` folder** to your hosting platform
3. **Update Module Federation URLs** in production configurations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Run the test suite: `npx nx run-many --target=test --all`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📚 Learn More

- [Nx Documentation](https://nx.dev)
- [Module Federation Guide](https://module-federation.github.io/)
- [React Router Documentation](https://reactrouter.com/)
- [CSS View Transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transitions_API)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
