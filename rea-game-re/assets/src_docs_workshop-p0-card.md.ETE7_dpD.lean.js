import{bV as e,aZ as r,aL as a,u as s,G as d,I as c}from"./chunks/framework.j23JX6Fn.js";const u=JSON.parse('{"title":"首关操作卡","description":"","frontmatter":{},"headers":[],"relativePath":"src/docs/workshop-p0-card.md","filePath":"src/docs/workshop-p0-card.md","lastUpdated":1796211185000}'),n={name:"src/docs/workshop-p0-card.md"};function l(p,t,i,h,g,b){const o=r("MermaidDiagram");return a(),s("div",null,[t[0]||(t[0]=d("",6)),c(o,{source:`flowchart TD
  accTitle: 首关胜负与重开
  accDescr: 松手发射后等待碰撞结束。猪被击败就胜利。有猪存活时，剩余弹药用来再试，用尽则失败。胜负两种结算都可以重开，恢复塔、猪和弹药。
  shot["松手发射，等待倒塔"] --> pig("猪被击败？")
  pig -->|是| win["胜利，显示分数"]
  pig -->|否| ammo("还有弹药？")
  ammo -->|有| shot
  ammo -->|无| loss["失败"]
  win --> reset["重开，恢复塔、猪和弹药"]
  loss --> reset
`}),t[1]||(t[1]=d("",50))])}const m=e(n,[["render",l]]);export{u as __pageData,m as default};
