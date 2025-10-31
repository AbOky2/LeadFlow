# 🚀 LeadFlow AI

**Générez des messages LinkedIn personnalisés et authentiques avec l'IA**

LeadFlow AI est un SaaS Next.js 15 qui utilise GPT-4o-mini pour créer des messages de prospection LinkedIn qui convertissent. Fini les messages vendeurs : nos messages apportent de la valeur, mentionnent l'actualité de vos prospects et engagent de vraies conversations.

![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o--mini-green)

## ✨ Fonctionnalités

- 🤖 **Génération IA** : Messages personnalisés propulsés par GPT-4o-mini
- 👔 **Ton Professionnel** : Jamais vendeur, toujours authentique
- ⚡ **Ultra Rapide** : Génération en moins de 5 secondes
- 📊 **Dashboard Intuitif** : Gérez tous vos prospects en un coup d'œil
- 💳 **Paiements Stripe** : Abonnements sécurisés
- 🔐 **Auth Clerk** : Authentification moderne et sécurisée
- 🔗 **LinkedIn OAuth** : Connexion native LinkedIn (optionnel)

## 🛠️ Stack Technique

### Frontend
- **Next.js 15** (App Router)
- **TypeScript** pour la sécurité des types
- **TailwindCSS** pour le design
- **React Hooks** pour la gestion d'état

### Backend
- **Next.js API Routes** (serverless)
- **OpenAI API** (GPT-4o-mini)
- **Clerk** (authentification)
- **Supabase** (PostgreSQL database)
- **Stripe** (paiements)
- **Puppeteer** (scraping LinkedIn sécurisé)

### Architecture
- **Clean Code** : Séparation des responsabilités
- **Type-Safe** : TypeScript strict activé
- **Modular** : Composants réutilisables
- **RESTful API** : Routes standardisées

## 📁 Structure du Projet

```
leadflow-ai/
├── app/
│   ├── api/
│   │   ├── generate-message/route.ts   # Génération IA
│   │   ├── linkedin/callback/route.ts  # OAuth LinkedIn
│   │   ├── stripe/webhook/route.ts     # Webhooks Stripe
│   │   └── leads/route.ts              # CRUD prospects
│   ├── dashboard/
│   │   └── page.tsx                    # Page dashboard
│   ├── layout.tsx                      # Layout global
│   ├── page.tsx                        # Landing page
│   └── globals.css                     # Styles globaux
├── components/
│   ├── MessageGenerator.tsx            # Générateur de messages
│   ├── LeadTable.tsx                   # Table prospects
│   ├── OnboardingVideo.tsx             # Vidéo d'onboarding
│   └── AddLeadForm.tsx                 # Formulaire ajout prospect
├── lib/
│   ├── openai.ts                       # Client OpenAI
│   ├── linkedin.ts                     # Client LinkedIn
│   ├── supabase.ts                     # Client Supabase
│   ├── stripe.ts                       # Client Stripe
│   └── config.ts                       # Configuration centralisée
├── types/
│   └── index.ts                        # Types TypeScript
├── public/
│   └── demo-video.mp4                  # Vidéo démo (à ajouter)
└── supabase/
    └── migrations/                     # Migrations SQL
```

## 🚀 Installation

### Prérequis

- Node.js 18.17+
- npm ou yarn
- Un compte Clerk (gratuit - authentification)
- Un compte Supabase (gratuit - base de données)
- Une clé API OpenAI
- Un compte Stripe (mode test)
- Une app LinkedIn Developer (optionnel)

### Étapes

1. **Cloner le repo**
```bash
git clone https://github.com/votre-username/leadflow-ai.git
cd leadflow-ai
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Créez un fichier `.env.local` à la racine :

```bash
# Clerk (Authentication)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# Supabase (Database only)
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=votre_anon_key
SUPABASE_SERVICE_ROLE_KEY=votre_service_key

# OpenAI
OPENAI_API_KEY=sk-proj-...

# Stripe (mode test)
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# LinkedIn (optionnel)
LINKEDIN_CLIENT_ID=78abc123def
LINKEDIN_CLIENT_SECRET=abc123def456
LINKEDIN_REDIRECT_URI=http://localhost:3000/api/linkedin/callback

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Configurer Clerk**

Voir le guide détaillé : [CLERK_SETUP.md](CLERK_SETUP.md)

En résumé :
- Créez un compte sur [clerk.com](https://clerk.com)
- Créez une nouvelle application
- Copiez les clés API dans `.env.local`
- Configurez les webhooks

5. **Configurer Supabase**

Créez les tables dans votre projet Supabase en exécutant le script :

```bash
# Dans le SQL Editor de Supabase, exécutez le fichier :
supabase/migrations/001_initial_schema.sql
```

Ce script crée :
- Table `users` (synchronisée avec Clerk via webhooks)
- Table `leads` (vos prospects LinkedIn)
- Table `messages` (messages générés par IA)

6. **Lancer le serveur de développement**

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

7. **Créez votre premier compte**

Allez sur `/sign-up` pour créer votre compte et commencer à utiliser l'application !

## 📖 Guide d'utilisation

### 1. Ajouter un prospect

Cliquez sur "Ajouter un prospect" et remplissez :
- Nom complet
- Poste
- Entreprise
- URL LinkedIn
- Dernier post (optionnel mais recommandé)

### 2. Générer un message

- Sélectionnez un prospect dans la liste
- Cliquez sur "Générer le message"
- L'IA crée un message personnalisé en 5 secondes
- Vous pouvez ajouter un prompt personnalisé

### 3. Envoyer sur LinkedIn

- Copiez le message généré
- Cliquez sur "Envoyer sur LinkedIn"
- Collez le message dans LinkedIn

## 🎨 Personnalisation du Prompt

Le prompt par défaut est optimisé pour les freelances dev React. Personnalisez-le dans `lib/openai.ts` :

```typescript
function buildDefaultPrompt(profile: ProfileData): string {
  return `
Tu es un [VOTRE PROFIL].
Ton ton est [VOTRE TON].

Cible : ${profile.job} chez ${profile.company}
...
  `;
}
```

## 🔐 Sécurité

- ✅ Authentification Clerk avec sessions sécurisées
- ✅ Middleware Next.js pour protection des routes
- ✅ Variables d'environnement sécurisées
- ✅ Row Level Security (RLS) activé sur Supabase
- ✅ Validation des données avec Zod
- ✅ Webhooks Stripe et Clerk signés
- ✅ Rate limiting recommandé en production

## 🚀 Déploiement

### Vercel (recommandé)

1. Push votre code sur GitHub
2. Importez le projet sur [Vercel](https://vercel.com)
3. Ajoutez les variables d'environnement
4. Déployez !

### Configuration post-déploiement

1. **Clerk** : Mettez à jour les URLs dans Clerk Dashboard
   ```
   Home URL: https://votre-domaine.com
   Sign-in URL: https://votre-domaine.com/sign-in
   Sign-up URL: https://votre-domaine.com/sign-up
   Webhook: https://votre-domaine.com/api/webhooks/clerk
   ```

2. **Stripe Webhooks** : Configurez l'URL de webhook dans Stripe Dashboard
   ```
   https://votre-domaine.com/api/stripe/webhook
   ```

3. **LinkedIn OAuth** : Mettez à jour la redirect URI
   ```
   https://votre-domaine.com/api/linkedin/callback
   ```

## 💡 Conseils de Prospection

### Messages qui convertissent

✅ **BON**
```
Salut Jean, j'ai vu ton post sur React Server Components. 
J'utilise les Server Actions pour réduire le JS client de 60%. 
Tu les as testés en prod ?
```

❌ **MAUVAIS**
```
Bonjour, je suis dev freelance et je peux t'aider 
à optimiser ton app React. Disponible pour un call ?
```

### Best Practices

1. **Mentionnez toujours leur post** : Montre que vous les avez lus
2. **Apportez de la valeur** : Partagez une astuce ou insight
3. **Posez une question** : Engagez la conversation
4. **Soyez concis** : 3 lignes max
5. **Évitez la vente** : Créez d'abord la relation

## 🛠️ Scripts Disponibles

```bash
npm run dev          # Lance le serveur de dev
npm run build        # Build pour production
npm run start        # Lance le serveur de prod
npm run lint         # Vérifie le code
npm run type-check   # Vérifie les types TypeScript
```

## 📊 Roadmap

- [ ] Intégration LinkedIn Messaging API
- [ ] Analytics des taux de conversion
- [ ] Templates de messages
- [ ] A/B testing automatique
- [ ] Extension Chrome
- [ ] Multi-langues

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 License

MIT License - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 💬 Support

- 📧 Email : support@leadflow-ai.com
- 💬 Discord : [Rejoindre la communauté](https://discord.gg/leadflow)
- 📖 Documentation : [docs.leadflow-ai.com](https://docs.leadflow-ai.com)

## 🙏 Remerciements

- [Next.js](https://nextjs.org/)
- [Clerk](https://clerk.com/)
- [OpenAI](https://openai.com/)
- [Supabase](https://supabase.com/)
- [Stripe](https://stripe.com/)
- [TailwindCSS](https://tailwindcss.com/)

---

**Fait avec ❤️ pour les freelances et entrepreneurs qui veulent automatiser leur prospection LinkedIn**

