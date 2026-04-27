import { Pool } from "pg";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";

function generateOTP() {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  return otp;
}

export const register = async (req: Request, res: Response) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    const pool = new Pool();
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "Utilisateur déjà existant" });
    }
    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);
    // Insérer le nouvel utilisateur dans la base de données
    const newUser = await pool.query(
      "INSERT INTO users (first_name, last_name, email, password) VALUES ($1, $2, $3, $4) RETURNING *",
      [firstName, lastName, email, hashedPassword],
    );
    const user = newUser.rows[0];
    // Générer un token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
      expiresIn: "1h",
    });
    res.status(201).json({ token });
  } catch (error) {
    console.error("Erreur lors de l'inscription :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const pool = new Pool();
    // Vérifier si l'utilisateur existe
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Utilisateur non trouvé" });
    }
    const user = userResult.rows[0];
    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Mot de passe incorrect" });
    }
    // Générer un token JWT
    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, {
      expiresIn: "1h",
    });
    res.json({ token });
  } catch (error) {
    console.error("Erreur lors de la connexion :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

export const logout = (req: Request, res: Response) => {
  // Pour le logout, on peut simplement demander au client de supprimer le token JWT stocké
  // Il n'y a pas de mécanisme de "déconnexion" côté serveur avec les JWT, car ils sont stateless
  res.json({ message: "Déconnexion réussie" });
};

export const resetPassword = async (req: Request, res: Response) => {
  const { email, newPassword } = req.body;
  try {
    const pool = new Pool();
    // Vérifier si l'utilisateur existe
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email],
    );
    if (userResult.rows.length === 0) {
      return res.status(400).json({ message: "Utilisateur non trouvé" });
    }
    const user = userResult.rows[0];
    // avant d'enregistrer le new mot de passe, on va ajouter une vérification OTP pour lui donner le droit de le faire
    const otp = generateOTP();
    // Ici, vous devriez envoyer l'OTP à l'utilisateur par email ou SMS. Pour simplifier, nous allons juste le retourner dans la réponse (ce qui n'est pas sécurisé en production).
    res.json({ message: "OTP généré", otp });
    if (req.body.otp !== otp) {
      return res
        .status(400)
        .json({ message: "OTP incorrect Changez le mot de passe impossible" });
    } else {
      // Hasher le nouveau mot de passe
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      // Mettre à jour le mot de passe de l'utilisateur
      await pool.query("UPDATE users SET password = $1 WHERE id = $2", [
        hashedPassword,
        user.id,
      ]);
      res.json({ message: "Mot de passe réinitialisé avec succès" });
    }
  } catch (error) {
    console.error(
      "Erreur lors de la réinitialisation du mot de passe :",
      error,
    );
    res.status(500).json({ message: "Erreur serveur" });
  }
};

