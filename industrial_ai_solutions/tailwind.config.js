module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./*.html"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Industrial Trust Anchor
        primary: {
          DEFAULT: "#1B365D", // blue-900 variant
          50: "#EFF6FF", // blue-50
          100: "#DBEAFE", // blue-100
          200: "#BFDBFE", // blue-200
          300: "#93C5FD", // blue-300
          400: "#60A5FA", // blue-400
          500: "#3B82F6", // blue-500
          600: "#2563EB", // blue-600
          700: "#1D4ED8", // blue-700
          800: "#1E40AF", // blue-800
          900: "#1B365D", // custom industrial blue
        },
        
        // Secondary Colors - Supporting Hierarchy
        secondary: {
          DEFAULT: "#2E5984", // blue-700 variant
          50: "#F0F9FF", // sky-50
          100: "#E0F2FE", // sky-100
          200: "#BAE6FD", // sky-200
          300: "#7DD3FC", // sky-300
          400: "#38BDF8", // sky-400
          500: "#0EA5E9", // sky-500
          600: "#0284C7", // sky-600
          700: "#2E5984", // custom industrial secondary
          800: "#075985", // sky-800
          900: "#0C4A6E", // sky-900
        },

        // Accent Colors - CTA and Conversion Moments
        accent: {
          DEFAULT: "#FF6B35", // orange-500 variant
          50: "#FFF7ED", // orange-50
          100: "#FFEDD5", // orange-100
          200: "#FED7AA", // orange-200
          300: "#FDBA74", // orange-300
          400: "#FB923C", // orange-400
          500: "#FF6B35", // custom safety orange
          600: "#EA580C", // orange-600
          700: "#C2410C", // orange-700
          800: "#9A3412", // orange-800
          900: "#7C2D12", // orange-900
        },

        // Background Colors
        background: "#FFFFFF", // white
        surface: {
          DEFAULT: "#F8FAFC", // slate-50
          100: "#F1F5F9", // slate-100
          200: "#E2E8F0", // slate-200
        },

        // Text Colors
        text: {
          primary: "#1A202C", // gray-800
          secondary: "#4A5568", // gray-600
          muted: "#718096", // gray-500
        },

        // Status Colors
        success: {
          DEFAULT: "#38A169", // green-600
          50: "#F0FDF4", // green-50
          100: "#DCFCE7", // green-100
          500: "#22C55E", // green-500
          600: "#38A169", // custom success green
        },

        warning: {
          DEFAULT: "#ED8936", // orange-400
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          400: "#F59E0B", // amber-400
          500: "#ED8936", // custom warning orange
        },

        error: {
          DEFAULT: "#E53E3E", // red-500
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#E53E3E", // custom error red
          600: "#DC2626", // red-600
        },

        // Border Colors
        border: {
          DEFAULT: "#E2E8F0", // slate-200
          light: "#F1F5F9", // slate-100
        },
      },

      fontFamily: {
        // Headlines - Technical precision with immediate impact
        headline: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        
        // Body - Engineering-friendly readability
        body: ['Open Sans', 'sans-serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
        
        // CTAs - Action-triggering clarity
        cta: ['Inter', 'sans-serif'],
        
        // Accents - Technical data and testimonials
        accent: ['Roboto', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
      },

      fontWeight: {
        'headline-semibold': '600',
        'headline-bold': '700',
        'headline-extrabold': '800',
        'body-normal': '400',
        'body-semibold': '600',
        'cta-semibold': '600',
        'accent-medium': '500',
      },

      boxShadow: {
        'cta': '0 4px 12px rgba(27, 54, 93, 0.15)',
        'cta-hover': '0 6px 16px rgba(27, 54, 93, 0.2)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.1)',
        'elevated': '0 4px 12px rgba(27, 54, 93, 0.15)',
      },

      transitionDuration: {
        '250': '250ms',
      },

      transitionTimingFunction: {
        'smooth': 'ease-in-out',
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
}