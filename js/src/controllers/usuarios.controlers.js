
import {db} from "../config/db.js";
// ============================
//  Rotas CRUD
// ============================


  export async function criarUsuario (req, res) {
    try {
      const { nome, Telefone, senha, num_Casa, tipo, cep } = req.body;
      if (!nome || !Telefone || !senha || !num_Casa || !tipo || !cep)
        return res.status(400).json({ erro: "Campos obrigatórios" });

      await db.execute(
        "INSERT INTO clientes (nome, Telefone, senha, num_Casa, tipo, CEP) VALUES (?, ?, ?, ?, ?, ?)",
        [nome, Telefone, senha, num_Casa, tipo, cep]
      )

      res.json({ mensagem: "Usuário criado com sucesso!" });
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  };

   export async function listarUsuarios (req, res)  {
    try {
      const [rows] = await db.execute("SELECT * FROM clientes");
      res.json(rows);
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }; 

  export async function listarUsuariosid (req, res)  {
    
    try {
      const [rows] = await db.execute("SELECT * FROM clientes WHERE Telefone = ? AND Senha = ?",
      [
      req.params.email,
      req.params.senha
      ]
      );
      res.json(rows);
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }; 

     export async function teste (req, res)  {
    try {
      res.json("hello");
    } catch (err) {
      res.status(500).json({ erro: err.message });
    }
  }; 

  