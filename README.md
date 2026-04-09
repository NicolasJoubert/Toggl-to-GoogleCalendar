# ⏱️ Toggl to Google Calendar Sync

[![Toggl Track](https://img.shields.io/badge/Toggl%20Track-E01E5A?style=for-the-badge&logo=toggltrack&logoColor=white)](https://toggl.com/)
[![Google Calendar](https://img.shields.io/badge/Google%20Calendar-4285F4?style=for-the-badge&logo=google-calendar&logoColor=white)](https://calendar.google.com/)
[![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google-apps-script&logoColor=white)](https://developers.google.com/apps-script)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

> **Automatisez la synchronisation de vos entrées de temps réelles vers votre agenda pour une analyse "Prévu vs Réel" sans frais.**

---

## 📖 L'Histoire du Projet (Le "Pourquoi")

En tant que développeur soucieux de mon organisation, j'utilise une méthode en deux temps :
1. **Planification :** Le dimanche, je découpe ma semaine en blocs de tâches sur Google Calendar.
2. **Exécution :** En semaine, j'utilise **Toggl Track** pour quantifier précisément le temps passé sur chaque projet.

### Le défi de l'automatisation
Initialement, j'utilisais **Zapier**, mais j'ai rapidement atteint les limites :
* **Quotas API** : Les appels fréquents saturaient le forfait gratuit.
* **Complexité payante** : La logique multi-branches (filtres, connexions multiples) nécessitait un abonnement Premium.
* **Make / n8n** : Des solutions puissantes mais parfois surdimensionnées pour ce besoin spécifique.

**La Solution :** J'ai développé ce script sur-mesure via **Google Apps Script**. C'est **gratuit**, **robuste**, et parfaitement intégré à l'écosystème Google.

---

## ✨ Fonctionnalités

* **Comparaison visuelle** : Permet de comparer visuellement vos blocs de planification (prévisionnel) et vos blocs de travail réel injectés par le script.
* **Gestion intelligente des doublons** : Le script vérifie l'existence d'une entrée (via ID ou timestamp) avant toute création.
* **Optimisation des coûts** : 0€ de frais de plateforme tiers.
* **Approche Data-Driven** : Idéal pour ajuster ses estimations futures en fonction de la réalité du terrain.

---

## 🚀 Installation & Configuration

### 1. Prérequis
* Un compte **Toggl Track** (Récupérez votre API Token dans *Profile Settings*).
* Un compte **Google**.

### 2. Mise en place du Script
1. Ouvrez [Google Apps Script](https://script.google.com/home).
2. Créez un nouveau projet nommé `Toggl-GCal-Sync`.
3. Copiez le contenu du fichier `Code.gs` de ce dépôt dans l'éditeur.

### 3. Variables d'environnement
Dans les **Paramètres du projet** (icône roue dentée), ajoutez les "Propriétés du script" suivantes :

| Clé | Description |
| :--- | :--- |
| `TOGGL_API_TOKEN` | Votre clé API Toggl. |
| `TOGGL_WORKSPACE_ID` | L'ID de votre Workspace Toggl. |
| `CALENDAR_ID` | Votre email (ou ID d'un agenda spécifique). |

### 4. Automatisation (Trigger)
1. Cliquez sur l'icône **Déclencheurs** (Trigger) à gauche (l'icône réveil).
2. Ajoutez un nouveau déclencheur.
3. Choisissez la fonction `main` ou `syncData`.
4. Sélectionnez "Saisi par le temps" -> "Toutes les heures" (ou selon votre préférence de fréquence).

---

## 🛠️ Stack Technique & Workflow
* **Langage :** JavaScript (ES6+) / Google Apps Script.
* **APIs :** Toggl Track v9 API & Google Calendar Service.
* **Workflow :** Développement assisté par IA pour l'optimisation des fonctions de parsing de date, la gestion des erreurs et la robust
