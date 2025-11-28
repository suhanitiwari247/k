@tailwind base;
@tailwind components;
@tailwind utilities;

/* Definition of the design system. All colors, gradients, fonts, etc should be defined here. 
All colors MUST be HSL.
*/

@layer base {
  :root {
    --background: 220 25% 97%;
    --foreground: 220 20% 10%;

    --card: 0 0% 100%;
    --card-foreground: 220 20% 10%;

    --popover: 0 0% 100%;
    --popover-foreground: 220 20% 10%;

    /* Royal Blue - Primary Brand */
    --primary: 217 91% 60%;
    --primary-foreground: 0 0% 100%;
    --primary-glow: 217 91% 70%;

    /* Neon Green - Accent */
    --secondary: 158 64% 52%;
    --secondary-foreground: 0 0% 100%;

    --muted: 220 15% 95%;
    --muted-foreground: 220 10% 45%;

    --accent: 158 64% 52%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;

    --border: 220 15% 90%;
    --input: 220 15% 90%;
    --ring: 217 91% 60%;

    --radius: 0.75rem;

    /* Glass effect colors */
    --glass-bg: 0 0% 100% / 0.7;
    --glass-border: 220 15% 90% / 0.3;

    /* Gradients */
    --gradient-primary: linear-gradient(135deg, hsl(217 91% 60%) 0%, hsl(217 91% 70%) 100%);
    --gradient-accent: linear-gradient(135deg, hsl(158 64% 52%) 0%, hsl(158 64% 62%) 100%);
    --gradient-hero: linear-gradient(135deg, hsl(217 91% 60%) 0%, hsl(158 64% 52%) 100%);
    --gradient-mesh: radial-gradient(at 0% 0%, hsl(217 91% 60% / 0.2) 0, transparent 50%),
                     radial-gradient(at 100% 0%, hsl(158 64% 52% / 0.2) 0, transparent 50%),
                     radial-gradient(at 100% 100%, hsl(217 91% 60% / 0.2) 0, transparent 50%),
                     radial-gradient(at 0% 100%, hsl(158 64% 52% / 0.2) 0, transparent 50%);

    /* Shadows */
    --shadow-glass: 0 8px 32px 0 rgba(31, 38, 135, 0.1);
    --shadow-glow: 0 0 30px hsl(217 91% 60% / 0.3);
    --shadow-neon: 0 0 20px hsl(158 64% 52% / 0.5);

    /* Sidebar */
    --sidebar-background: 220 20% 98%;
    --sidebar-foreground: 220 20% 15%;
    --sidebar-primary: 217 91% 60%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 220 15% 95%;
    --sidebar-accent-foreground: 220 20% 15%;
    --sidebar-border: 220 15% 90%;
    --sidebar-ring: 217 91% 60%;
  }

  .dark {
    --background: 220 25% 6%;
    --foreground: 220 10% 95%;

    --card: 220 20% 10%;
    --card-foreground: 220 10% 95%;

    --popover: 220 20% 10%;
    --popover-foreground: 220 10% 95%;

    --primary: 217 91% 60%;
    --primary-foreground: 0 0% 100%;
    --primary-glow: 217 91% 70%;

    --secondary: 158 64% 52%;
    --secondary-foreground: 0 0% 100%;

    --muted: 220 20% 15%;
    --muted-foreground: 220 10% 60%;

    --accent: 158 64% 52%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 62% 50%;
    --destructive-foreground: 0 0% 100%;

    --border: 220 20% 18%;
    --input: 220 20% 18%;
    --ring: 217 91% 60%;

    /* Glass effect for dark mode */
    --glass-bg: 220 20% 10% / 0.7;
    --glass-border: 220 20% 25% / 0.3;

    /* Dark mode gradients */
    --gradient-hero: linear-gradient(135deg, hsl(217 91% 50%) 0%, hsl(158 64% 42%) 100%);
    --gradient-mesh: radial-gradient(at 0% 0%, hsl(217 91% 40% / 0.3) 0, transparent 50%),
                     radial-gradient(at 100% 0%, hsl(158 64% 42% / 0.3) 0, transparent 50%),
                     radial-gradient(at 100% 100%, hsl(217 91% 40% / 0.3) 0, transparent 50%),
                     radial-gradient(at 0% 100%, hsl(158 64% 42% / 0.3) 0, transparent 50%);

    --shadow-glass: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
    --shadow-glow: 0 0 30px hsl(217 91% 50% / 0.4);
    --shadow-neon: 0 0 20px hsl(158 64% 42% / 0.6);

    --sidebar-background: 220 20% 8%;
    --sidebar-foreground: 220 10% 90%;
    --sidebar-primary: 217 91% 60%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 220 20% 15%;
    --sidebar-accent-foreground: 220 10% 90%;
    --sidebar-border: 220 20% 18%;
    --sidebar-ring: 217 91% 60%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground font-sans antialiased;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  }
}

@layer utilities {
  /* Glass morphism effects */
  .glass {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }

  .dark .glass {
    background: rgba(30, 41, 59, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  /* Gradient text */
  .gradient-text {
    background: var(--gradient-hero);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Gradient background */
  .gradient-bg {
    background: var(--gradient-hero);
  }

  /* Mesh gradient background */
  .mesh-bg {
    background: var(--gradient-mesh);
  }

  /* Hover glow effect */
  .hover-glow {
    transition: all 0.3s ease;
  }

  .hover-glow:hover {
    box-shadow: var(--shadow-glow);
    transform: translateY(-2px);
  }

  /* Neon accent glow */
  .neon-glow {
    box-shadow: var(--shadow-neon);
  }

  /* Status badge animations */
  @keyframes pulse-soft {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.6;
    }
  }

  .animate-pulse-soft {
    animation: pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  /* Floating animation */
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .animate-float {
    animation: float 3s ease-in-out infinite;
  }

  /* Gradient animation */
  @keyframes gradient-shift {
    0% {
      background-position: 0% 50%;
    }
    50% {
      background-position: 100% 50%;
    }
    100% {
      background-position: 0% 50%;
    }
  }

  .animate-gradient {
    background-size: 200% 200%;
    animation: gradient-shift 3s ease infinite;
  }
}
