# 🚀 Quick Start - LeadFlow AI

## ✅ Ce qui est déjà fait

- ✅ Clerk configuré (clés valides détectées)
- ✅ Next.js 15 + TypeScript
- ✅ Structure complète du projet
- ✅ Middleware et routes API

## ⚠️ Erreurs actuelles

### 1. Erreur 500 sur `/api/leads`

**Cause** : Supabase n'est pas encore configuré

**Solution** : Configurez Supabase en 5 minutes

## 🎯 Configuration Supabase (REQUIS)

### Étape 1 : Créer un projet Supabase (2 min)

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un compte (gratuit)
3. **Create new project** :
   - Name : `leadflow-ai`
   - Password : (générez un mot de passe fort)
   - Region : West EU (Europe de l'Ouest)

### Étape 2 : Créer les tables (2 min)

1. Dans votre projet Supabase, allez dans **SQL Editor**
2. Cliquez sur **New query**
3. Copiez-collez le contenu du fichier `supabase/migrations/001_initial_schema.sql`
4. Cliquez sur **Run** (ou `Cmd + Enter`)
5. Vérifiez dans **Table Editor** que 3 tables sont créées :
   - ✅ `users`
   - ✅ `leads`
   - ✅ `messages`

### Étape 3 : Récupérer les clés (1 min)

1. Allez dans **Settings** → **API**
2. Copiez ces 3 valeurs :
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role** (cliquez sur "Reveal") → `SUPABASE_SERVICE_ROLE_KEY`

### Étape 4 : Mettre à jour .env.local

Ouvrez `.env.local` et remplacez :

```bash
# AVANT (placeholders invalides)
NEXT_PUBLIC_SUPABASE_URL=https://example.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=placeholder
SUPABASE_SERVICE_ROLE_KEY=placeholder

# APRÈS (vos vraies clés)
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Étape 5 : Redémarrer

```bash
# Arrêtez le serveur (Ctrl + C)
npm run dev
```

## 🎉 Test de l'application

Une fois Supabase configuré, testez :

1. **Ouvrez** : http://localhost:3000
2. **Cliquez** sur "Commencer gratuitement"
3. **Créez** votre compte (email + mot de passe)
4. **Accédez** au dashboard
5. **Ajoutez** un prospect
6. **Générez** un message !

## 📋 Checklist complète

| Composant | Status |
|-----------|--------|
| ✅ Clerk (Auth) | ✅ **CONFIGURÉ** |
| ⏳ Supabase (DB) | ⚠️ **À CONFIGURER** (5 min) |
| ⏳ OpenAI (IA) | ⏳ Optionnel pour tester l'UI |
| ⏳ Stripe (Paiements) | ⏳ Optionnel pour MVP |

## 🔑 Variables d'environnement actuelles

Votre `.env.local` doit contenir :

```bash
# ✅ Clerk - CONFIGURÉ
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_aW50ZW5zZS1mYXduLTY3...
CLERK_SECRET_KEY=sk_test_y9feNSO71vN9mqlaDkLdOboMLMEbJuLbRLguVWVVok

# ⚠️ Supabase - À CONFIGURER
NEXT_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# ⏳ OpenAI - Optionnel pour tester l'UI
OPENAI_API_KEY=sk-proj-...

# ⏳ Stripe - Optionnel
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

## 💡 Notes importantes

### Sans OpenAI (pour tester l'UI)

Vous pouvez tester toute l'interface **sans OpenAI** :
- ✅ Créer un compte
- ✅ Voir le dashboard
- ✅ Ajouter des prospects
- ✅ Voir la liste des prospects
- ❌ Générer des messages (nécessite OpenAI)

### Configuration OpenAI (quand vous êtes prêt)

1. Allez sur [platform.openai.com](https://platform.openai.com)
2. Créez une clé API
3. Ajoutez du crédit (minimum 5$)
4. Copiez la clé dans `.env.local` → `OPENAI_API_KEY`

## 🆘 En cas de problème

### Erreur 500 sur /api/leads

❌ **Cause** : Supabase pas configuré ou tables manquantes  
✅ **Solution** : Suivez les étapes ci-dessus

### Erreur "Missing Clerk keys"

❌ **Cause** : `.env.local` pas créé ou clés invalides  
✅ **Solution** : Vos clés Clerk sont bonnes, continuez !

### L'app ne démarre pas

❌ **Cause** : node_modules corrompus  
✅ **Solution** :
```bash
rm -rf node_modules .next
npm install
npm run dev
```

## 📚 Documentation complète

- **CLERK_SETUP.md** - Guide complet Clerk
- **SETUP.md** - Configuration complète
- **README.md** - Documentation générale
- **PROMPTS.md** - Exemples de prompts

## ⏱️ Temps estimé

- ✅ Clerk : **FAIT**
- ⏳ Supabase : **5 minutes**
- ⏳ OpenAI : **2 minutes** (quand vous voulez tester l'IA)
- ⏳ Stripe : **10 minutes** (pour la prod)

**Total pour une démo fonctionnelle : 5 minutes !** 🚀

---

**Prochaine étape** : Configurez Supabase en suivant les étapes ci-dessus, puis redémarrez le serveur !

