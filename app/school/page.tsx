import React from 'react';
import CardCarousel from 'components/CardCarousel';

const cards = [
  {
    id: "",
    title: "En cours",
    description: "En cours",
    image: "/placeholder1.jpg",
    ctaText: "Voir le projet",
    ctaLink: "#"
  },
  {
    id: "",
    title: "En cours",
    description: "En cours",
    image: "/placeholder1.jpg",
    ctaText: "Voir le projet",
    ctaLink: "#"
  },
  {
    id: "",
    title: "En cours",
    description: "En cours",
    image: "/placeholder1.jpg",
    ctaText: "Voir le projet",
    ctaLink: "#"
  },
];

export default function ContentPage() {
  return (
    <CardCarousel cards={cards} />
  );
}