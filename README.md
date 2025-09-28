# Dylan Trimble Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Next.js 15 with TypeScript and Tailwind CSS
- **Responsive Design**: Mobile-first approach with beautiful animations
- **Dark Mode**: Automatic dark/light mode detection
- **Fast Performance**: Optimized with Next.js App Router and Turbopack
- **Monorepo Structure**: Organized codebase with clear separation of concerns

## 📁 Project Structure

```
dyltrimble_portfolio/
├── .github/
│   └── workflows/          # GitHub Actions workflows
├── apps/
│   └── portfolio/          # Next.js application
│       ├── src/
│       │   ├── app/        # App Router pages
│       │   └── components/ # React components
│       ├── public/         # Static assets
│       └── package.json
├── data/                   # Portfolio data (JSON files)
├── docs/                   # Documentation
└── README.md
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Development**: [Turbopack](https://turbo.build/pack) for fast development
- **Deployment**: [Vercel](https://vercel.com/) (recommended)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18.0 or later
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dyltrimble_portfolio
```

2. Navigate to the portfolio app:
```bash
cd apps/portfolio
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

In the `apps/portfolio` directory:

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code linting

## 🎨 Customization

### Portfolio Data

Update the JSON files in the `data/` directory:

- `data/profile.json` - Personal information, skills, and experience
- `data/projects.json` - Portfolio projects and case studies

### Styling

The project uses Tailwind CSS for styling. Customize the design by:

1. Modifying the Tailwind config in `tailwind.config.ts`
2. Updating component styles in the `src/components/` directory
3. Adding custom CSS in `src/app/globals.css`

### Components

Main components are located in `src/components/`:

- `Header.tsx` - Navigation header with mobile menu
- `Hero.tsx` - Landing section with introduction
- `About.tsx` - About section with skills and journey
- `Projects.tsx` - Portfolio projects showcase
- `Contact.tsx` - Contact form and social links

## 🤖 Automated Development (Planned)

This portfolio is designed to work with automated feature development using OpenCode. See `docs/automated-feature-development.md` for the planned workflow that will:

- Parse GitHub issues/tickets
- Generate code using OpenCode CLI
- Create pull requests automatically
- Ensure code quality and consistency

## 🚢 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set the build command to: `cd apps/portfolio && npm run build`
3. Set the output directory to: `apps/portfolio/.next`
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

Dylan Trimble - dylan@example.com

Project Link: [https://github.com/dyltrimble/portfolio](https://github.com/dyltrimble/portfolio)
