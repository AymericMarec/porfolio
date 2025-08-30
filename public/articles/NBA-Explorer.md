# Rapport de Projet - Blog / README

**Date:** Décembre 2024

---

## Introduction

Dans le cadre de ma formation en **Informatique B2 → B3 à Ynov Bordeaux Campus**, j'ai réalisé un **projet compensatoire** en autonomie, en l'absence de stage. Ce projet avait pour but de mettre en pratique mes compétences techniques, tout en produisant un livrable structuré et professionnel.

J'ai choisi de travailler sur une application **fullstack** : un **front-end en Next.js**, un **back-end en Symfony**, et une base de données **PostgreSQL**.

---

## Contexte et Objectifs

L'objectif était de développer une application web fonctionnelle et bien organisée, avec :

* Une **authentification sécurisée** (login / register).
* L'exploitation d'une **API externe** (NBA).
* Une architecture claire, pensée pour la réutilisabilité et la maintenabilité.

En résumé, j'ai construit :

* Une interface moderne et modulable en **Next.js**.
* Une **API Symfony** pour la gestion des utilisateurs.
* Une base de données **PostgreSQL** robuste pour centraliser les informations.

---

## Technologies Utilisées

* **Next.js (TypeScript)** : interface et logique front-end.
* **Symfony (PHP)** : API REST pour l'authentification.
* **PostgreSQL** : gestion des données.
* **API NBA** : récupération et exploitation de données externes.

---

## Développement et Organisation

Travaillant seul, j'ai opté pour une démarche organisée et efficace :

* Mise en place d'une **arborescence claire** dans le projet Next.js.
* Création de **composants réutilisables** pour accélérer le développement.
* Centralisation des logiques communes via des **fonctions utilitaires**.
* Travail par **journées complètes de développement**, permettant une immersion totale.

Cette méthode m'a permis de progresser rapidement tout en gardant un code lisible et maintenable.

---

## Difficultés Rencontrées & Solutions

Comme dans tout projet, certaines étapes ont demandé plus de réflexion :

### 1. **Authentification (login / register)**

* **Contrainte** : Next.js ne gère pas directement l'authentification.
* **Solution** : mise en place d'une **API Symfony dédiée** connectée à PostgreSQL.

### 2. **API externe limitée**

* **Problème** : l'API NBA avait un quota de requêtes limité.
* **Solution** : optimisation des appels et mise en cache côté front.

Ces défis m'ont permis de renforcer ma capacité à trouver des solutions concrètes.

---

## Bilan Personnel

Ce projet m'a apporté de nombreuses choses :

* **Travail en autonomie complète**, avec une organisation proche d'un contexte professionnel.
* **Montée en compétences** sur Next.js, Symfony et PostgreSQL.
* **Approche structurée** : poser des bases solides a permis une avancée plus rapide.
* **Code maintenable et clair**, pensé pour évoluer.

J'ai pris l'habitude de travailler comme si le projet devait être repris par une équipe, ce qui m'a obligé à garder une rigueur professionnelle.

---

## Conclusion et Perspectives

Ce projet a été une belle opportunité pour consolider mes compétences en développement fullstack et pour expérimenter une gestion autonome de A à Z.

La suite logique de ce parcours est de poursuivre vers un **Master en développement fullstack**, afin de travailler sur des projets plus ambitieux et variés.

---

*Projet réalisé dans le cadre de la formation Ynov Bordeaux Campus - Informatique B2 → B3*
