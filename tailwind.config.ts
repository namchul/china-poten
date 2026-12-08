import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      screens: {
        // 기획 기준: 780px 이상이면 PC(2단) 레이아웃
        pc: "780px",
      },
      colors: {
        navy: {
          DEFAULT: "#243b6b",
          dark: "#1b2e54",
          light: "#33518c",
        },
        accent: "#ff6b2c",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "맑은 고딕",
          "Pretendard",
          "Noto Sans KR",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
