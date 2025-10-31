# 🛠️ Guide de Configuration LeadFlow AI

Ce guide vous accompagne pas à pas dans la configuration de LeadFlow AI, de zéro à production.

## Table des Matières

1. [Prérequis](#prérequis)
2. [Configuration Clerk](#configuration-clerk)
3. [Configuration Supabase](#configuration-supabase)
4. [Configuration OpenAI](#configuration-openai)
5. [Configuration Stripe](#configuration-stripe)
6. [Configuration LinkedIn](#configuration-linkedin-optionnel)
7. [Installation Locale](#installation-locale)
8. [Déploiement Production](#déploiement-production)
9. [Dépannage](#dépannage)

## Prérequis

- Node.js 18.17+ ([Télécharger](https://nodejs.org/))
- npm ou yarn
- Un éditeur de code (VS Code recommandé)
- Git

## Configuration Clerk

**Clerk gère toute l'authentification de l'application.**

👉 **Suivez le guide complet** : [CLERK_SETUP.md](CLERK_SETUP.md)

### Configuration rapide

1. Créez un compte sur [clerk.com](https://clerk.com)
2. Créez une nouvelle application
3. Copiez les clés API :
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `CLERK_WEBHOOK_SECRET` (après configuration des webhooks)

## Configuration Supabase

**Supabase est utilisé uniquement pour la base de données (pas pour l'auth).**

### 1. Créer un projet

1. Allez sur [supabase.com](https://supabase.com)
2. Cliquez sur "Start your project"
3. Créez un nouveau projet :
   - **Name** : leadflow-ai
   - **Database Password** : Générez un mot de passe fort
   - **Region** : Choisissez la plus proche (ex: West EU)

### 2. Récupérer les clés API

1. Dans le dashboard, allez dans **Settings** → **API**
2. Copiez ces valeurs :
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** → `SUPABASE_SERVICE_ROLE_KEY` ⚠️ Secret

### 3. Créer les tables

1. Allez dans **SQL Editor**
2. Copiez le contenu de `supabase/migrations/001_initial_schema.sql`
3. Exécutez le script (Run)
4. Vérifiez dans **Table Editor** que les 3 tables sont créées

⚠️ **Important** : La table `users` utilise les IDs de Clerk (TEXT), pas des UUIDs. Elle est automatiquement synchronisée via les webhooks Clerk.

## Configuration OpenAI

### 1. Créer une clé API

1. Allez sur [platform.openai.com](https://platform.openai.com)
2. **API keys** → **Create new secret key**
3. Nommez-la "LeadFlow AI"
4. Copiez la clé → `OPENAI_API_KEY`
5. ⚠️ Ne la perdez pas, elle ne s'affichera qu'une fois

### 2. Ajouter du crédit (si premier compte)

1. **Settings** → **Billing**
2. **Add payment method**
3. Ajoutez au minimum 5$ pour commencer

### 3. Tester la clé

```bash
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer VOTRE_CLE_API"
```

Si vous voyez une liste de modèles, c'est bon ! ✅

## Configuration Stripe

### 1. Créer un compte

1. Allez sur [stripe.com](https://stripe.com)
2. Créez un compte (gratuit)
3. Activez le **mode test** (toggle en haut à droite)

### 2. Récupérer les clés API

1. **Developers** → **API keys**
2. Copiez :
   - **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - **Secret key** → `STRIPE_SECRET_KEY` ⚠️ Secret

### 3. Créer un produit (optionnel pour MVP)

1. **Products** → **Add product**
2. **Name** : LeadFlow AI Pro
3. **Pricing** : Recurring, 29€/mois
4. Sauvegardez et copiez le **Price ID**

### 4. Configurer les webhooks (après déploiement)

On le fera après le déploiement, car on a besoin de l'URL publique.

## Configuration LinkedIn (Optionnel)

⚠️ **Note** : L'intégration LinkedIn est optionnelle pour l'MVP. Vous pouvez la faire plus tard.

### 1. Créer une app

1. Allez sur [linkedin.com/developers/apps](https://www.linkedin.com/developers/apps)
2. **Create app**
3. Remplissez :
   - **App name** : LeadFlow AI
   - **LinkedIn Page** : Créez une page si nécessaire
   - **Privacy policy URL** : `https://votre-domaine.com/privacy` (placeholder OK)
   - **App logo** : Un logo simple

### 2. Configurer OAuth

1. **Auth** tab
2. **Redirect URLs** → Add :
   - Dev : `http://localhost:3000/api/linkedin/callback`
   - Prod : `https://votre-domaine.com/api/linkedin/callback`

### 3. Récupérer les credentials

1. **Auth** tab
2. Copiez :
   - **Client ID** → `LINKEDIN_CLIENT_ID`
   - **Client Secret** → `LINKEDIN_CLIENT_SECRET`

### 4. Demander les permissions

1. **Products** tab
2. Demandez l'accès à :
   - Sign In with LinkedIn
   - Share on LinkedIn (pour lire les posts)

⚠️ L'approbation peut prendre 1-2 jours.

## Installation Locale

### 1. Cloner le projet

```bash
git clone https://github.com/votre-username/leadflow-ai.git
cd leadflow-ai
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Créer le fichier .env.local

```bash
cp .env.example .env.local
```

Éditez `.env.local` avec vos vraies clés :

```bash
# Clerk (Authentication)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_... # On le remplira après

# Supabase (Database only)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# OpenAI
OPENAI_API_KEY=sk-proj-...

# Stripe
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_... # On le remplira après
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...

# LinkedIn (optionnel)
LINKEDIN_CLIENT_ID=78abc...
LINKEDIN_CLIENT_SECRET=abc123...
LINKEDIN_REDIRECT_URI=http://localhost:3000/api/linkedin/callback

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Lancer le serveur

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) 🎉

## Déploiement Production

### Option 1 : Vercel (Recommandé)

1. **Push sur GitHub**

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/votre-username/leadflow-ai.git
git push -u origin main
```

2. **Importer sur Vercel**

- Allez sur [vercel.com](https://vercel.com)
- **Import Project** → GitHub
- Sélectionnez votre repo

3. **Ajouter les variables d'environnement**

Dans **Settings** → **Environment Variables**, ajoutez toutes les variables de `.env.local`

⚠️ **Important** : Ne committez JAMAIS `.env.local` !

4. **Déployer**

Cliquez sur **Deploy**. Votre site sera en ligne en 2 minutes ! 🚀

5. **Configurer les webhooks Stripe**

Maintenant qu'on a l'URL publique :

- Stripe Dashboard → **Developers** → **Webhooks**
- **Add endpoint**
- URL : `https://votre-domaine.vercel.app/api/stripe/webhook`
- Events : `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
- Copiez le **Signing secret** → `STRIPE_WEBHOOK_SECRET` dans Vercel

### Option 2 : Autres Plateformes

- **Railway** : Similaire à Vercel
- **Netlify** : Support Next.js 15
- **DigitalOcean App Platform** : Plus de contrôle

## Dépannage

### "Clerk not configured"

✅ Vérifiez que `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` et `CLERK_SECRET_KEY` sont dans `.env.local`  
✅ Redémarrez le serveur dev après avoir modifié `.env.local`  
✅ Consultez [CLERK_SETUP.md](CLERK_SETUP.md) pour la configuration détaillée

### "Supabase client error"

✅ Vérifiez que les clés Supabase sont correctes  
✅ Vérifiez que les tables sont bien créées  
✅ Vérifiez que RLS est activé  
✅ Note: Supabase n'est utilisé que pour la base de données, pas pour l'auth

### "OpenAI API error"

✅ Vérifiez que votre clé API est valide  
✅ Vérifiez que vous avez du crédit  
✅ Vérifiez que `gpt-4o-mini` est disponible dans votre région

### "Stripe webhook signature invalid"

✅ Vérifiez que `STRIPE_WEBHOOK_SECRET` est correct  
✅ Utilisez le secret de **test mode** en dev  
✅ Utilisez le secret de **live mode** en prod

### LinkedIn OAuth ne marche pas

✅ Vérifiez que la redirect URI est exactement celle configurée  
✅ Vérifiez que votre app LinkedIn est approuvée  
✅ Vérifiez que les scopes sont corrects

### Build fails en production

✅ Vérifiez que toutes les variables d'env sont définies  
✅ Lancez `npm run build` en local pour reproduire  
✅ Vérifiez les logs de build sur Vercel

## 🎉 C'est tout !

Votre SaaS est maintenant opérationnel ! 

### Prochaines étapes

1. Testez la génération de messages
2. Ajoutez vos premiers prospects
3. Configurez Stripe (quand vous êtes prêt à monétiser)
4. Ajoutez LinkedIn OAuth (optionnel)
5. Personnalisez le prompt pour votre persona

### Besoin d'aide ?

- 📖 Consultez le [README.md](README.md)
- 💬 Ouvrez une issue sur GitHub
- 📧 Contactez support@leadflow-ai.com

**Happy prospecting! 🚀**

