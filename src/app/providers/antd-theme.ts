import { ThemeConfig } from "antd";
import { UI_COLORS } from "@/shared/styles";

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: UI_COLORS.primary,
    borderRadius: 4,
    colorBgBase: "#FFFFFF",
  },
  components: {
    Button: {
      colorPrimary: UI_COLORS.primary,
      colorPrimaryHover: UI_COLORS.primaryHover,
      colorPrimaryActive: UI_COLORS.primaryActive,
      borderRadius: 4,
    },
    Input: {
      borderRadius: 4,
    },
    Modal: {
      borderRadiusLG: 6,
    },
  },
};
