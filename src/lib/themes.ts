export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    shadow: string;
    success: string;
    error: string;
    warning: string;
  };
  typography: {
    fontFamily: string;
    fontSize: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      "2xl": string;
      "3xl": string;
    };
    fontWeight: {
      normal: string;
      medium: string;
      semibold: string;
      bold: string;
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  borders: {
    width: string;
    style: string;
  };
}

export const themes: Theme[] = [
  {
    id: "light",
    name: "Light",
    description: "Clean and minimal light theme",
    colors: {
      primary: "#3b82f6",
      secondary: "#64748b",
      accent: "#8b5cf6",
      background: "#ffffff",
      surface: "#f8fafc",
      text: "#0f172a",
      textSecondary: "#64748b",
      border: "#e2e8f0",
      shadow: "rgba(0, 0, 0, 0.1)",
      success: "#10b981",
      error: "#ef4444",
      warning: "#f59e0b",
    },
    typography: {
      fontFamily: "Inter, system-ui, sans-serif",
      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
    },
    spacing: {
      xs: "0.25rem",
      sm: "0.5rem",
      md: "1rem",
      lg: "1.5rem",
      xl: "2rem",
      "2xl": "3rem",
    },
    borderRadius: {
      sm: "0.25rem",
      md: "0.5rem",
      lg: "0.75rem",
      xl: "1rem",
      full: "9999px",
    },
    shadows: {
      sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
      xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
    },
    borders: {
      width: "1px",
      style: "solid",
    },
  },
  {
    id: "dark",
    name: "Dark",
    description: "Elegant dark theme for night owls",
    colors: {
      primary: "#60a5fa",
      secondary: "#94a3b8",
      accent: "#a78bfa",
      background: "#0f172a",
      surface: "#1e293b",
      text: "#f8fafc",
      textSecondary: "#cbd5e1",
      border: "#334155",
      shadow: "rgba(0, 0, 0, 0.3)",
      success: "#34d399",
      error: "#f87171",
      warning: "#fbbf24",
    },
    typography: {
      fontFamily: "Inter, system-ui, sans-serif",
      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
    },
    spacing: {
      xs: "0.25rem",
      sm: "0.5rem",
      md: "1rem",
      lg: "1.5rem",
      xl: "2rem",
      "2xl": "3rem",
    },
    borderRadius: {
      sm: "0.25rem",
      md: "0.5rem",
      lg: "0.75rem",
      xl: "1rem",
      full: "9999px",
    },
    shadows: {
      sm: "0 1px 2px 0 rgba(0, 0, 0, 0.3)",
      md: "0 4px 6px -1px rgba(0, 0, 0, 0.3)",
      lg: "0 10px 15px -3px rgba(0, 0, 0, 0.3)",
      xl: "0 20px 25px -5px rgba(0, 0, 0, 0.3)",
    },
    borders: {
      width: "1px",
      style: "solid",
    },
  },
  {
    id: "neobrutalism",
    name: "Neobrutalism",
    description: "Bold, raw, and unapologetic design",
    colors: {
      primary: "#ff6b6b",
      secondary: "#4ecdc4",
      accent: "#ffe66d",
      background: "#f7f7f7",
      surface: "#ffffff",
      text: "#2d3436",
      textSecondary: "#636e72",
      border: "#2d3436",
      shadow: "#2d3436",
      success: "#00b894",
      error: "#d63031",
      warning: "#fdcb6e",
    },
    typography: {
      fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
      fontSize: {
        xs: "0.875rem",
        sm: "1rem",
        base: "1.125rem",
        lg: "1.25rem",
        xl: "1.5rem",
        "2xl": "2rem",
        "3xl": "2.5rem",
      },
      fontWeight: {
        normal: "400",
        medium: "600",
        semibold: "700",
        bold: "900",
      },
    },
    spacing: {
      xs: "0.5rem",
      sm: "0.75rem",
      md: "1.25rem",
      lg: "2rem",
      xl: "2.5rem",
      "2xl": "4rem",
    },
    borderRadius: {
      sm: "0",
      md: "0",
      lg: "0",
      xl: "0",
      full: "0",
    },
    shadows: {
      sm: "4px 4px 0px #2d3436",
      md: "6px 6px 0px #2d3436",
      lg: "8px 8px 0px #2d3436",
      xl: "12px 12px 0px #2d3436",
    },
    borders: {
      width: "3px",
      style: "solid",
    },
  },
  {
    id: "retro-winxp",
    name: "Retro WinXP",
    description: "Nostalgic Windows XP aesthetic",
    colors: {
      primary: "#0078d7",
      secondary: "#c1c1c1",
      accent: "#ffcc00",
      background: "#ece9d8",
      surface: "#ffffff",
      text: "#000000",
      textSecondary: "#666666",
      border: "#0a246a",
      shadow: "rgba(0, 0, 0, 0.5)",
      success: "#008000",
      error: "#ff0000",
      warning: "#ff8000",
    },
    typography: {
      fontFamily: "Tahoma, Verdana, Arial, sans-serif",
      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
    },
    spacing: {
      xs: "0.25rem",
      sm: "0.5rem",
      md: "0.75rem",
      lg: "1rem",
      xl: "1.5rem",
      "2xl": "2rem",
    },
    borderRadius: {
      sm: "0",
      md: "0",
      lg: "0",
      xl: "0",
      full: "0",
    },
    shadows: {
      sm: "inset 1px 1px 0px #ffffff, inset -1px -1px 0px #808080",
      md: "inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080",
      lg: "inset 3px 3px 0px #ffffff, inset -3px -3px 0px #808080",
      xl: "inset 4px 4px 0px #ffffff, inset -4px -4px 0px #808080",
    },
    borders: {
      width: "2px",
      style: "solid",
    },
  },
  {
    id: "futuristic",
    name: "Futuristic",
    description: "High-tech sci-fi inspired design",
    colors: {
      primary: "#00ffff",
      secondary: "#ff00ff",
      accent: "#ffff00",
      background: "#000000",
      surface: "#0a0a0a",
      text: "#00ff00",
      textSecondary: "#00cc00",
      border: "#00ffff",
      shadow: "rgba(0, 255, 255, 0.3)",
      success: "#00ff00",
      error: "#ff0000",
      warning: "#ff8000",
    },
    typography: {
      fontFamily: "Courier New, monospace",
      fontSize: {
        xs: "0.75rem",
        sm: "0.875rem",
        base: "1rem",
        lg: "1.125rem",
        xl: "1.25rem",
        "2xl": "1.5rem",
        "3xl": "1.875rem",
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
    },
    spacing: {
      xs: "0.5rem",
      sm: "1rem",
      md: "1.5rem",
      lg: "2rem",
      xl: "3rem",
      "2xl": "4rem",
    },
    borderRadius: {
      sm: "0.5rem",
      md: "1rem",
      lg: "1.5rem",
      xl: "2rem",
      full: "50%",
    },
    shadows: {
      sm: "0 0 10px rgba(0, 255, 255, 0.5)",
      md: "0 0 20px rgba(0, 255, 255, 0.5)",
      lg: "0 0 30px rgba(0, 255, 255, 0.5)",
      xl: "0 0 40px rgba(0, 255, 255, 0.5)",
    },
    borders: {
      width: "1px",
      style: "solid",
    },
  },
];

export const getThemeById = (id: string): Theme => {
  return themes.find((theme) => theme.id === id) || themes[0];
};
