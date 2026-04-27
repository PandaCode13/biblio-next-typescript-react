import {Request as req, Response as res} from 'express';
import {User, User as user} from '../models/user.model';
import {Pool} from 'pg';

const pool = new Pool();

// fonction pour récupérer les informations d'un utilisateur
export const getUser = async (req: req, res: res) => {
    try {
        // on récupère les données de l'utilisateur 
        const user: User = req.user as User; // on suppose que l'auth middleware a ajouté l'utilisateur à la requête
        // on retourne les données de l'utilisateur (sans le mot de passe)
        const {password, ...userData} = user; // on exclut le mot de passe
        res.json(userData);
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur :', error);
        res.status(500).json({message: 'Erreur serveur'});
    }
};

// fonction pour mettre à jour les informations d'un utilisateur
export const updateUser = async (req: req, res: res) => {
    try {
        const user: User = req.user as User; // on suppose que l'auth middleware a ajouté l'utilisateur à la requête
        const {firstName, lastName} = req.body; // on récupère les nouvelles données à mettre à jour
        // on met à jour les données de l'utilisateur dans la base de données
        const updatedUser = await pool.query(
            "UPDATE users SET first_name = $1, last_name = $2 WHERE id = $3 RETURNING *",
            [firstName, lastName, user.id]
        );
        const updatedUserData = updatedUser.rows[0];
        // on retourne les données mises à jour de l'utilisateur (sans le mot de passe)
        const {password, ...userData} = updatedUserData; // on exclut le mot de passe
        res.json(userData);
    } catch (error) {
        console.error('Erreur lors de la mise à jour de l\'utilisateur :', error);
        res.status(500).json({message: 'Erreur serveur'});
    }
};

// fonction pour supprimer un utilisateur via son id ou via son nom et prénom
export const deleteUser = async (req: req, res: res) => {
    try {
        const user: User = req.user as User; // on suppose que l'auth middleware a ajouté l'utilisateur à la requête
        // on supprime l'utilisateur de la base de données
        await pool.query(
            "DELETE FROM users WHERE id = $1",
            [user.id]
        );
        res.json({message: 'Utilisateur supprimé avec succès'});
    } catch (error) {
        console.error('Erreur lors de la suppression de l\'utilisateur :', error);
        res.status(500).json({message: 'Erreur serveur'});
    }
};

// function pour afficher les données d'un utilisateur à son profil
export const getUserProfile = async (req: req, res: res) => {
    try {
        const user : User = req.user as User;
        await pool.query(
            "SELECT first_name, last_name, email, passwordFROM users WHERE id = $1",
            [user.id]
        ).then(result => {
            if (result.rows.length === 0) {
                return res.status(404).json({message: 'Utilisateur non trouvé'});
            }
            const userData = result.rows[0];
            res.json(userData);
        });
    }catch (error) {
        console.error('Erreur lors de la récupération du profil de l\'utilisateur :', error);
        res.status(500).json({message: 'Erreur serveur'});
    }
};