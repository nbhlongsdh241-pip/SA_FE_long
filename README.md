# Yolo Application

A React application that replicates the Zalo application for Vietnam, featuring both mobile webview and desktop application screens.

## 🚀 Technology Stack

- **React** with TypeScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Icon library
- **shadcn/ui** - Pre-built UI components

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **pnpm** package manager

## 🛠️ Installation

1. Extract the archive file to your desired location

2. Navigate to the project directory:

```bash
cd zalo-login-app
```

3. Install dependencies:

```bash
npm install
```

Or if you prefer pnpm:

```bash
pnpm install
```

## 🏃 Running the Application

### Development Server

To start the development server with hot module replacement:

```bash
npm run dev
```

Or with pnpm:

```bash
pnpm dev
```

The application will be available at `http://localhost:5173`

### Production Build

To build the application for production:

```bash
npm run build
```

Or with pnpm:

```bash
pnpm build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

Or with pnpm:

```bash
pnpm preview
```

## 📱 Screens

The application includes 5 screens:

**Mobile Screens:**

1. Welcome/Onboarding - Language selector and video call illustration (http://localhost:3000/mobile/welcome)
2. Phone Number Input - Country code dropdown and phone input (http://localhost:3000/mobile/phone)
3. Password Entry - Password field with show/hide toggle (http://localhost:3000/mobile/password)

**Desktop Screens:**

1. QR Code Login - QR code display with instructions (http://localhost:3000/desktop/qr)
2. Password Login - Form with phone, password, and CAPTCHA fields (http://localhost:3000/desktop/password)

The application automatically switches between mobile and desktop layouts based on viewport width (768px breakpoint).
