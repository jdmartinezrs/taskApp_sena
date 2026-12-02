import {createAppHeader} from "./app-header.js"
import {createAppSideBar} from "./app-sidebar.js"

function createAppLayout({sectionTitle, navigationItems}){
return `<div class= "app-layout">
   ${createAppHeader(sectionTitle)}
   ${createAppSideBar(navigationItems)}
    <main class = "app-main">
    </main>
    </div>`;
}

function handleLayoutClick(event, layoutElement){
if (!(event.target instanceof Element )) return;

const link = event.target.closest(".app-sidebar__link");
if(!link || !layoutElement.contains(link)) return;

console.log(
    `Seleccionaste: ${link.textContent.trim()} (${link.getAttribute("href")})`
)
}

export function mountAppLayout(rootElement,options){

rootElement.innerHTML = createAppLayout(options);
const layoutElement = document.querySelector(".app-layout")
layoutElement.addEventListener('click',(event)=>(handleLayoutClick(event,layoutElement)
))
}