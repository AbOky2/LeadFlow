# 🔐 Configuration Clerk pour LeadFlow AI

Ce guide vous explique comment configurer Clerk pour l'authentification de LeadFlow AI.

## Pourquoi Clerk ?

Clerk offre une solution d'authentification moderne et complète :
- ✅ **UI pré-construites** pour sign-in/sign-up
- ✅ **Authentification sociale** (Google, GitHub, etc.)
- ✅ **MFA intégré** (2FA, codes de sécurité)
- ✅ **Session management** automatique
- ✅ **Webhooks** pour synchroniser les utilisateurs
- ✅ **Localization** (interface en français)
- ✅ **User management** via dashboard

## Étape 1 : Créer un compte Clerk

1. Allez sur [clerk.com](https://clerk.com)
2. Cliquez sur "Start for free"
3. Créez votre compte (GitHub recommandé pour dev)

## Étape 2 : Créer une application

1. Dans le dashboard Clerk, cliquez sur "**Create Application**"
2. **Application name** : LeadFlow AI
3. **Sélectionnez les méthodes d'authentification** :
   - ✅ Email
   - ✅ Google (recommandé)
   - ✅ GitHub (optionnel)
4. Cliquez sur "**Create Application**"

## Étape 3 : Récupérer les clés API

Dans le dashboard de votre application :

1. Allez dans **API Keys**
2. Copiez ces valeurs dans votre `.env.local` :

```bash
# Publishable Key (public, peut être exposé)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...

# Secret Key (privé, ne jamais exposer)
CLERK_SECRET_KEY=sk_test_...
```

## Étape 4 : Configurer les URL de redirection

1. Allez dans **Paths**
2. Configurez les chemins :

### Development (localhost:3000)
```
Sign-in page: /sign-in
Sign-up page: /sign-up
After sign-in: /dashboard
After sign-up: /dashboard
```

### Production (après déploiement)
```
Home URL: https://votre-domaine.com
Sign-in URL: https://votre-domaine.com/sign-in
Sign-up URL: https://votre-domaine.com/sign-up
```

## Étape 5 : Configurer les Webhooks

Les webhooks permettent de synchroniser les utilisateurs Clerk avec votre base de données Supabase.

### En développement (avec ngrok ou similaire)

1. Installez ngrok :
```bash
npm install -g ngrok
```

2. Lancez ngrok :
```bash
ngrok http 3000
```

3. Copiez l'URL ngrok (ex: `https://abc123.ngrok.io`)

### Configuration dans Clerk

1. Dans le dashboard Clerk, allez dans **Webhooks**
2. Cliquez sur "**Add Endpoint**"
3. **Endpoint URL** :
   - Dev : `https://abc123.ngrok.io/api/webhooks/clerk`
   - Prod : `https://votre-domaine.com/api/webhooks/clerk`
4. **Events** - Sélectionnez :
   - ✅ `user.created`
   - ✅ `user.deleted`
5. Cliquez sur "**Create**"
6. Copiez le **Signing Secret** et ajoutez-le dans `.env.local` :

```bash
CLERK_WEBHOOK_SECRET=whsec_...
```

## Étape 6 : Personnaliser l'apparence (optionnel)

### 1. Branding

Allez dans **Customization** → **Branding** :
- Uploadez votre logo
- Configurez les couleurs (bleu #2563eb pour matcher le design)

### 2. Localisation

```typescript
// app/layout.tsx
import { frFR } from '@clerk/localizations';

<ClerkProvider localization={frFR}>
  {/* ... */}
</ClerkProvider>
```

Déjà configuré dans le projet ! ✅

## Étape 7 : Configuration des emails

1. Allez dans **Email & SMS**
2. Configurez les templates :
   - Email de vérification
   - Email de réinitialisation de mot de passe
3. Personnalisez le contenu (optionnel)

## Étape 8 : Configuration de production

### Avant de déployer sur Vercel/Production

1. **Passez en mode Production** dans Clerk Dashboard
2. Créez de nouvelles clés API (production)
3. Mettez à jour les variables d'environnement sur Vercel :

```bash
# Production keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_live_...
CLERK_SECRET_KEY=sk_live_...
```

4. Configurez le webhook production :
```
https://votre-domaine.com/api/webhooks/clerk
```

## Fonctionnalités disponibles

### Sign Up (Inscription)

- Email + mot de passe
- Google OAuth
- Vérification email automatique
- Formulaire personnalisé

Route : `/sign-up`

### Sign In (Connexion)

- Email + mot de passe
- "Remember me"
- "Forgot password"
- Connexion sociale

Route : `/sign-in`

### User Profile (Profil utilisateur)

Clerk fournit un composant `<UserButton />` déjà intégré dans le dashboard qui permet :
- Voir son profil
- Changer son mot de passe
- Gérer les sessions actives
- Se déconnecter

### Session Management

- Sessions persistantes
- Auto-refresh des tokens
- Protection des routes via middleware
- Déconnexion automatique après inactivité

## Sécurité

### Routes protégées

Le middleware Clerk protège automatiquement toutes les routes sauf :
- `/` (landing page)
- `/sign-in`
- `/sign-up`
- `/api/stripe/webhook` (webhooks Stripe)

```typescript
// middleware.ts
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/stripe/webhook',
]);
```

### Vérification côté serveur

Toutes les API routes vérifient l'authentification :

```typescript
import { auth } from '@clerk/nextjs/server';

const { userId } = auth();
if (!userId) {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
```

## Testing

### Compte de test

1. Créez un compte test via `/sign-up`
2. Vérifiez l'email (en dev, les emails sont dans les logs Clerk)
3. Testez la connexion via `/sign-in`

### Dashboard Clerk

Dans **Users**, vous pouvez :
- Voir tous les utilisateurs
- Créer des utilisateurs manuellement
- Réinitialiser les mots de passe
- Bannir des utilisateurs

## Limites du plan gratuit

- ✅ 10,000 utilisateurs actifs mensuels (MAU)
- ✅ Authentification sociale illimitée
- ✅ Webhooks illimités
- ✅ Support email

Largement suffisant pour commencer ! 🚀

## Troubleshooting

### "Clerk publishable key not found"

✅ Vérifiez que `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` est dans `.env.local`  
✅ Redémarrez le serveur dev (`npm run dev`)

### Les webhooks ne fonctionnent pas en local

✅ Utilisez ngrok pour exposer localhost  
✅ Vérifiez que l'URL webhook est correcte dans Clerk Dashboard  
✅ Vérifiez les logs dans Clerk Dashboard → Webhooks → Attempts

### "Invalid signature" sur webhook

✅ Vérifiez que `CLERK_WEBHOOK_SECRET` est correct  
✅ Ne modifiez pas le body de la requête avant vérification

### L'utilisateur n'est pas créé dans Supabase

✅ Vérifiez que le webhook `user.created` est activé  
✅ Vérifiez les logs de l'endpoint `/api/webhooks/clerk`  
✅ L'utilisateur sera créé automatiquement lors de sa première action même sans webhook

## Migration depuis Supabase Auth

Si vous aviez des utilisateurs avec Supabase Auth :

1. Exportez les utilisateurs de Supabase
2. Créez un script de migration pour les importer dans Clerk
3. Envoyez des emails de réinitialisation de mot de passe

**Note** : LeadFlow AI était initialement configuré avec Supabase Auth, mais Clerk offre une meilleure expérience utilisateur.

## Ressources

- 📖 [Documentation Clerk](https://clerk.com/docs)
- 🎥 [Vidéos tutoriels](https://clerk.com/videos)
- 💬 [Discord Clerk](https://clerk.com/discord)
- 📧 Support : support@clerk.com

## Prochaines étapes

Une fois Clerk configuré :

1. ✅ Testez l'inscription et la connexion
2. ✅ Vérifiez que les utilisateurs sont créés dans Supabase
3. ✅ Ajoutez des prospects et testez la génération de messages
4. ✅ Configurez Stripe pour les paiements

**Votre authentification est maintenant sécurisée et scalable ! 🔐**

