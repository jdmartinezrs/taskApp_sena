import { initSales } from "../../features/sales/index.js";
import { initUsers } from "../../features/users/index.js";
import { initTasks } from "../../features/tasks/index.js";

export const routers = [
  {
   path: "#/"
},
   {
    path: "#/users",
    init:initUsers
  } ,
  {
    path: "#/tasks",
    init: initTasks
  },
  {
    path: "#/sales",
    init: initSales
  }
];


