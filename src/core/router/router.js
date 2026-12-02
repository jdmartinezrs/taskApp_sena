import { routers } from "./routers.js";

const findRouteAndParams = (path)=>{

for(const route of routers){
 if (route.path === path) {
      return route;
    }

}
return null;
}

const handelNavigation = () =>{
  const hash = window.location.hash || '#/';
  const currentPath = hash.split('?')[0]

  const route = findRouteAndParams(currentPath);
  if (!route) {
    console.warn(`Ruta no encontrada: ${currentPath}`);
    return;
  }

  route.init?.();
}

export function startRouter(){

window.addEventListener("hashchange",(event)=>{
handelNavigation()
  
})
};

window.addEventListener("DOMContentLoaded",(event)=>{
  handelNavigation()
})