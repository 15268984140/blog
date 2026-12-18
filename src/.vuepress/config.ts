/*
 * @Autor: curry
 * @Description: 
 * @Date: 2022-12-03 22:11:32
 */
import { defineUserConfig } from "vuepress";
import theme from "./theme.js";

export default defineUserConfig({
  base: "/blog/",

  locales: {
    "/": {
      lang: "zh-CN",
      title: "进阶宝库",
    },
  },

  theme,
});
