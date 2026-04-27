import React from "react";
import "./css/Home.css";
import { Link } from "react-router-dom";

export const Home = () => {

  const books = [
    {
      id: 1,
      titre: "Le Petit Prince",
      auteur: "Antoine de Saint-Exupéry",
      couverture: "https://example.com/couverture-petit-prince.jpg"
    },
    {
      id: 2,
      titre: "1984",
      auteur: "George Orwell",
      couverture: "https://example.com/couverture-1984.jpg"
    },
    {
      id: 3,
      titre: "Les Misérables",
      auteur: "Victor Hugo",
      couverture: "https://example.com/couverture-les-miserables.jpg"
    }, 
    {
      id: 4,
      titre: "Le Seigneur des Anneaux",
      auteur: "J.R.R. Tolkien",
      couverture: "https://example.com/couverture-seigneur-des-anneaux.jpg"
    }, 
    {
      id: 5,
      titre: "Harry Potter à l'école des sorciers",
      auteur: "J.K. Rowling",
      couverture: "https://example.com/couverture-harry-potter.jpg"
    }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">

      <div className="welcome">
        <h1 className="title">Bienvenue dans <span>Biblio</span> !</h1>
        <p className="subtitle">Découvrez notre collection numérique de livres et de ressources académiques.</p>
        <div className="liens">
          <Link to="/catalogue" className="btn btn-primary">
            Voir le catalogue
          </Link>
          <Link to="/connexion" className="btn btn-secondary">
            Se connecter ou s'inscrire
          </Link>
        </div>
      </div>

      <div className="separator"></div>

      <div className="naouveautes">
        <h2>Nouveautés</h2>
        <p>Découvrez les dernières acquisitions de notre bibliothèque numérique.</p>

        <div className="book-list">
          {books.map((book) => (
            <div key={book.id} className="book-card">
              <img src={book.couverture} alt={`Couverture de ${book.titre}`} className="book-cover" />
              <h3 className="book-title">{book.titre}</h3>
              <p className="book-author">{book.auteur}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
