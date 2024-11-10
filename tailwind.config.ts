import { set } from "lodash";
import type { Config } from "tailwindcss"

export const colorsSet = {
  'primary-bg-0': '#ECECEC',
  'primary-bg-1': '#F2F7FF',
  'primary-bg-2': '#D1E4FF',
  'primary-bg-3': '#ADD9FF',
  'primary-4': '#72B7FB',
  'primary-5': '#10154C',
  'primary-active': '#002952',

  'secondary-1': '#05BBA5',
  'secondary-2': '#0AB39C',
  'secondary-3': '#007185',

  'success-5': '#DAF4F0',
  'success-5-hover': '#afefe5',
  'success-4': '#AEE4AD',
  'success-3': '#73C686',
  'success-2': '#0AB39C',
  'success-1': '#016764',

  'waring-6': '#C45500',
  'waring-5': '#FEF4E4',
  'waring-4': '#FFE1A8',
  'waring-3': '#FDC66E',
  'waring-2': '#F56F4B',
  'waring-1': '#F7B84B',

  'error-5': '#FDECEF',
  'error-4': '#FFABB5',
  'error-3': '#FA8091',
  'error-2': '#B12704',
  'error-1': '#DA072D',
  'dust-red-red-6': '#E8472E',

  'other-1': '#F2EEFC',
  'other-1-hover': '#845adf4d',
  'other-2': '#845ADF',

  'text-1': '#F0F6FC',
  'text-2': '#B1BAC4',
  'text-3': '#929DAA',
  'text-4': '#5A6271',
  'text-5': '#2C333A',
  'text-6': '#484F58',

  'icon-1': '#CDD3DB',
  'icon-2': '#A1ACB8',
  'icon-3': '#858F9B',

  'border-3': '#CCD4DC',
  'border-2': '#E9EDF2',
  'border-1': '#F2F4F7',

  'neutral-1': '#FFF',
  'neutral-2': '#F8F9FB',
  'neutral-3': '#F6F8FC',
  'neutral-4': '#EBEDEF',
  'neutral-5': '#D4D7E4',
  'neutral-6': '#1C2C3F',
  'neutral-7': '#131921',
  'neutral-8': '#858F9B',

  'transparent-white-400': 'rgba(255, 255, 255, 0.40)',
  'transparent-black-800': 'rgba(0, 0, 0, 0.80)',
  'transparent-black-500': 'rgba(0, 0, 0, 0.50)',
  'transparent-black-400': 'rgba(0, 0, 0, 0.40)',

  'transparent-blueGray-900': 'rgba(19, 29, 38, 0.90)',
  'transparent-blueGray-400': 'rgba(19, 29, 38, 0.40)',
  'transparent-blueGray-50': 'rgba(30, 41, 59, 0.05)',

  'base-white': '#fff',
  'dark-neutral-1-text-900': '#F0F6FC',
  'dark-neutral-1-text-800': '#DCE4EC',
  'dark-neutral-1-text-700': '#C8D1D9',
  'dark-neutral-1-text-600': '#B1BAC4',
  'dark-neutral-1-text-500': '#8B949E',
  'dark-neutral-1-text-400': '#6D7681',
  'dark-neutral-1-text-300': '#484F58',
  'dark-neutral-1-text-200': '#30363D',
  'dark-neutral-1-text-100': '#21262D',
  'dark-neutral-1-text-50': '#161B22',

  'dark-neutral-2-border-300': '#4C535B',
  'dark-neutral-2-border-200': '#30363D',
  'dark-neutral-2-border-100': '#1E2328',
  'dark-neutral-2-border-50': '#14181C',

  'dark-neutral-3-bg-500': '#484F58',
  'dark-neutral-3-bg-400': '#30363D',
  'dark-neutral-3-bg-300': '#21262D',
  'dark-neutral-3-bg-200': '#161B22',
  'dark-neutral-3-bg-100': '#0D1116',
  'dark-neutral-3-bg-50': '#02040A',
  'base-black': '#000',

  'dashboard-progress-stroke': '#262B40',
  'dashboard-progress-trial': '#F0F2F5',

  'tag-positive-bg': '#49E39E',
  'tag-negative-bg': '#F06548',

  'chart-tick': '#686868',
  'chart-tooltip-bg': '#002952',
  'chart-dashline-stroke': '#1319217C',
  'chart-bg-even-line-bg': '#F1F4FD',
  'chart-outbox-bg': '#F8F9FE',
  'chart-line-orange': '#F06548',
  'salon-sub-sibar-bg': '#252627',
};

const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './assets/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    borderWidth: {
      DEFAULT: '1.5px',
      '0': '0',
      '2': '2px',
      '3': '3px',
      '4': '4px',
      '6': '6px',
      '8': '8px',
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      boxShadow: {
        'btn-secondary': '0px 0px 0px 3px rgba(0, 113, 133, 0.20)',
        'btn-danger': '0px 0px 0px 3px rgba(218, 7, 45, 0.20)',
        'btn-purple': '0px 0px 0px 3px #F2EEFC',
        'custom': '0px 4px 8px -4px rgba(0, 0, 0, 0.10)',
        'statistic-item':'0px 4px 4px rgba(0, 0, 0, 0.25)',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

Object.entries(colorsSet).map(([key, code]) => {
  set(config.theme.extend.colors, [key], {
    DEFAULT: code,
    foreground: code,
  });
});

config.theme.extend.colors
export default config