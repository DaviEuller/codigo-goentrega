import {criarUsuario, listarUsuarios, teste, listarUsuariosid} from "../controllers/usuarios.controlers.js";
import express from "express"


const route = express.Router();

route.post("/", criarUsuario);
route.get("/", listarUsuarios);
route.get("/login/:email/:senha", listarUsuariosid);
route.get("/a", teste)

export default route 