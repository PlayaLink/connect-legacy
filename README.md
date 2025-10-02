# Connect Legacy

A full-stack React application built with modern tools for rapid prototyping and development.

🔗 **[View on GitHub](https://github.com/PlayaLink/connect-legacy)**

A modern React app starter with Supabase backend integration and Figma MCP server for design-to-code workflows.

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **State Management**: TanStack Query (React Query)
- **Routing**: React Router v6
- **Design Integration**: Figma MCP Server
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A Supabase account (for backend features)
- A Figma account (for design integration)

### Installation

1. Clone and install dependencies:
```bash
cd connect-legacy
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
# Edit .env.local with your actual values
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## 🔧 Environment Configuration

Create a `.env.local` file with the following variables:

```env
# Figma API Configuration
VITE_FIGMA_API_TOKEN=your_figma_api_token_here

# Supabase Configuration  
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Getting Your API Keys

**Figma API Token:**
1. Go to [Figma Account Settings](https://www.figma.com/settings)
2. Navigate to "Personal Access Tokens"
3. Generate a new token
4. Copy the token to your `.env.local` file

**Supabase Keys:**
1. Create a new project at [Supabase Dashboard](https://supabase.com/dashboard)
2. Go to Project Settings → API
3. Copy the Project URL and anon public key
4. Add them to your `.env.local` file

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── Layout.tsx      # Main app layout
├── pages/              # Route components
│   ├── Home.tsx        # Homepage with status cards
│   └── Figma.tsx       # Figma integration testing
├── lib/                 # Utilities
│   ├── supabase.ts     # Supabase client
│   └── figma.ts        # Figma API utilities
└── types/              # TypeScript definitions
    └── index.ts        # Common types
```

## 🎨 Features

### Homepage
- **Status Dashboard**: Check connection status for Supabase and Figma
- **Environment Info**: View current configuration
- **Quick Actions**: Links to set up integrations

### Figma Integration
- **API Testing**: Test your Figma API connection
- **File Explorer**: Fetch Figma file data with MCP server
- **Node Selection**: Get specific component/frame data

### Development Features
- **Hot Reload**: Instant updates during development
- **TypeScript**: Full type safety
- **Tailwind CSS**: Utility-first styling
- **Responsive Design**: Mobile-first approach

## 🔗 Integration Points

### Supabase Integration
- Database connection testing
- Authentication setup (ready to implement)
- Real-time subscriptions (ready to implement)
- Edge functions support (ready to implement)

### Figma Integration
- MCP Server integration (✅ Available)
- Direct API calls to connected devices
- Component data fetching
- Design token extraction

## 📚 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚧 Next Steps

1. **Set up Supabase**: Configure your database and authentication
2. **Test Figma Integration**: Use the Figma page to test API connectivity
3. **Add Components**: Start building your UI components
4. **Set up Storybook**: Book components for documentation

## 🆘 Troubleshooting

**Environment Variables Not Loading:**
- Ensure `.env.local` is in the project root
- Restart the development server after changing env vars
- Check that variable names start with `VITE_`

**Figma API Issues:**
- Verify your token has read permissions
- Check that the file key is correct
- Ensure the file is accessible to your token

**Supabase Connection Issues:**
- Verify your project URL and anon key
- Check that your Supabase project is active
- Test the connection in Supabase Studio

---

Built with ❤️ using modern web technologies