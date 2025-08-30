import React from 'react';
import CardCarousel from 'components/CardCarousel';

const testCards = [
  {
    id: "NBA-Explorer",
    title: "NBA-Explorer",
    description: "J’ai conçu une application web permettant de consulter des données liées à la NBA, avec un système d’authentification pour gérer les utilisateurs. L’idée était de proposer une interface claire et moderne, tout en structurant le projet comme un vrai environnement professionnel, de la base de données jusqu’au rendu final côté front.",
    image: "/placeholder1.jpg",
    ctaText: "Voir le projet",
    ctaLink: "/pro/NBA-Explorer"
  },
];

export default function ContentPage() {
  return (
    <CardCarousel cards={testCards} />
  );
}