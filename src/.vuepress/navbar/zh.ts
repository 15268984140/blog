/*
 * @Autor: curry
 * @Description: 
 * @Date: 2022-12-03 22:11:32
 */
import { navbar } from "vuepress-theme-hope";

export const zhNavbar = navbar([
  { text: "主页", icon: "navigation", link: "/" },
  { text: "博客主页", icon: "blog", link: "/blog/" },
  { text: "学习笔记", icon: "code", link: "/codenotes/" },
  // { text: "浮生杂记", icon: "note", link: "/floatinglife/" },
  { text: "关于我", icon: "people", link: "/aboutMe/" },
  // {
  //   text: "资源宝库",
  //   icon: "advance",
  //   prefix: "/resources/",
  //   children: [
  //     {
  //       text: "书籍资源",
  //       icon: "animation",
  //       link: "books/"
  //     },
  //     {
  //       text: "影音资源",
  //       icon: "play",
  //       link: "videos/"
  //     },
  //   ],
  // },
]);
