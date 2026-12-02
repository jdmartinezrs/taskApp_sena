import {mountAppLayout} from "./src/styles/template/app-layout.js"
import { navigationItems } from "./src/core/item.js";
import{startRouter}from "./src/core/router/router.js"

const rootElement = document.querySelector('#app-root');

export function startApp(){
    //alert("Hola")
    mountAppLayout(rootElement,{sectionTitle:"Tareas", navigationItems});
    startRouter()
    document.addEventListener(`DOMContentLoaded`,(e)=>{
        console.log(`Bienvenido a mi web`)
    })
}

