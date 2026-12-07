import{_ as r,H as t,o as s,c as o,aO as c,l as i,j as n}from"./chunks/framework.BOYua8CB.js";const k=JSON.parse('{"title":"成功路径","description":"","frontmatter":{},"headers":[],"relativePath":"src/project/week/success-paths.md","filePath":"src/project/week/success-paths.md","lastUpdated":1796616284000}'),l={name:"src/project/week/success-paths.md"};function p(d,a,h,m,u,_){const e=t("MermaidDiagram");return s(),o("div",null,[a[0]||(a[0]=c("",11)),i(e,{source:`sequenceDiagram
  accTitle: 建图者与同学复验同一草稿
  accDescr: 建图者交出草稿版本和操作记录。同学独立复开，重跑胜利、失败与重开，回报结果。能复现才复制做下一关，有差异就定位第一处差异。
  participant A as 建图者
  participant B as 复验同学
  A->>B: 交草稿版本、操作与预期
  Note over B: 复开，试胜负与复位
  B-->>A: 回报版本与实测现象
`}),a[1]||(a[1]=n("p",null,"四项均能复现，就从这版复制下一关。若结果不同，先对照双方记录，找到第一处与预期不符的操作。",-1))])}const g=r(l,[["render",p]]);export{k as __pageData,g as default};
