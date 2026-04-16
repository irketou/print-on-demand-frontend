# Print-on-Demand Frontend

A modern, stylish print-on-demand customization platform built with Next.js, TypeScript, and Fabric.js.

## Features

### 🎨 Advanced Design Customization
- **Upload Images**: Drag & drop or click to upload design images
- **Real-time Canvas Editing**: Professional design tools with Fabric.js
- **Advanced Controls**:
  - Zoom in/out with mouse or keyboard (+/-)
  - Rotate designs (R key)
  - Adjust opacity (increase/decrease)
  - Flip horizontal/vertical
  - Layer management (bring to front/back)
  - Duplicate designs (D key)
  - Reset transformations (Escape key)
  - Delete designs (Delete/Backspace key)

### 🤖 AI-Powered Design Generation
- **Free AI Generation**: Uses Hugging Face Stable Diffusion API
- **Registration Modal**: Collects emails for user management
- **Fallback System**: Graceful degradation to placeholder images

### 🎯 Product Personalization
- **Color Customization**: Interactive color picker for product base
- **Size & Material Selection**: Multiple options for each
- **Real-time Preview**: See changes instantly on the canvas

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Set up Hugging Face API (Optional for AI Generation)
1. Go to [Hugging Face](https://huggingface.co/settings/tokens)
2. Create a new token with "Read" permissions
3. Copy the token and add it to `.env.local`:
```env
NEXT_PUBLIC_HUGGINGFACE_API_KEY=hf_your_actual_token_here
```

### 3. Run the Development Server
```bash
npm run dev
```

### 4. Open in Browser
Navigate to `http://localhost:3000`

## Usage

### For Customers
1. **Browse Products**: Visit the home page to see available products
2. **Customize**: Click "Personnaliser" on any product
3. **Upload Design**: Drag & drop an image or use AI generation
4. **Edit Design**: Use the canvas tools to position, resize, and style your design
5. **Personalize Product**: Change colors, sizes, and materials
6. **Add to Cart**: Ready for checkout

### Keyboard Shortcuts
- **+/-**: Zoom in/out
- **R**: Rotate design
- **D**: Duplicate design
- **Delete/Backspace**: Remove design
- **Escape**: Reset design transformations

## Technical Details

### Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **Canvas**: Fabric.js v7
- **State Management**: Zustand
- **API**: Axios, TanStack Query
- **AI**: Hugging Face Inference API

### Architecture
- **Components**: Modular design with reusable components
- **State**: Centralized design state with Zustand
- **Canvas**: Professional-grade design editing with Fabric.js
- **API**: RESTful API calls with error handling

### File Structure
```
src/
├── app/                 # Next.js app router
├── components/
│   ├── layout/         # Layout components
│   └── product/        # Product-specific components
├── hooks/              # Custom React hooks
├── services/           # API services
├── types/              # TypeScript definitions
└── utils/              # Utility functions
```

## API Integration

### AI Generation
The app integrates with Hugging Face's free Stable Diffusion API:
- **Model**: `stabilityai/stable-diffusion-2-1`
- **Rate Limits**: Free tier with reasonable limits
- **Fallback**: Placeholder images when API is unavailable

### Future Backend Integration
The frontend is designed to easily integrate with a backend API for:
- User authentication
- Order processing
- Payment handling
- Design storage
- Email collection management

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own print-on-demand business!
