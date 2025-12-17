// ============================
//  Dependências
// ============================
import express from "express";

import bodyParser from "body-parser";
import cors from "cors";
import usuariosRoutes from "./src/Routes/usuario.routes.js";
import wpp from "./src/Routes/wpp.routes.js"

// ============================
//  Configuração do servidor
// ============================
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/usuarios", usuariosRoutes)
app.use("/wpp", wpp)

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
