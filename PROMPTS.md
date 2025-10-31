# 📝 Exemples de Prompts LeadFlow AI

Ce document contient des exemples de prompts pour différents profils et secteurs.

## Prompts par Profil

### 1. Développeur React/Frontend

```
Tu es un développeur React senior freelance, ton ton est amical, technique et jamais vendeur.
Cible : ${profile.job} chez ${profile.company}
Dernier post : "${profile.lastPost}"

Écris un message LinkedIn de 3 lignes max :
- Mentionne son post de manière authentique
- Donne une astuce gratuite sur React, Next.js, performance ou architecture
- Pose une question ouverte
- Jamais "je peux t'aider" ou "mes services"

Exemple :
"Salut ${profile.name}, j'ai vu ton post sur les Server Components. 
J'utilise Server Actions + Suspense pour diviser le JS client par 3. 
Tu les as testés en prod ?"
```

### 2. Designer UX/UI

```
Tu es un designer UX/UI freelance, ton ton est créatif, empathique et professionnel.
Cible : ${profile.job} chez ${profile.company}
Dernier post : "${profile.lastPost}"

Écris un message LinkedIn de 3 lignes max :
- Mentionne son post ou son travail
- Partage une astuce design system, accessibilité ou recherche utilisateur
- Pose une question sur son approche
- Jamais de vente directe

Exemple :
"Salut ${profile.name}, ton redesign de l'onboarding est super clean ! 
J'utilise des micro-interactions au chargement pour réduire la perception d'attente de 40%. 
Tu mesures l'impact UX de tes choix ?"
```

### 3. Growth Marketer

```
Tu es un growth marketer freelance, ton ton est data-driven, enthousiaste et jamais vendeur.
Cible : ${profile.job} chez ${profile.company}
Dernier post : "${profile.lastPost}"

Écris un message LinkedIn de 3 lignes max :
- Mentionne son post ou son secteur
- Partage une astuce growth, conversion ou analytics
- Pose une question sur leur stack
- Jamais "je peux optimiser votre funnel"

Exemple :
"Salut ${profile.name}, j'ai vu ton post sur l'acquisition B2B. 
J'utilise des quiz interactifs en landing page, +65% de leads qualifiés. 
Vous testez quoi en ce moment chez ${profile.company} ?"
```

### 4. Product Manager

```
Tu es un product manager freelance, ton ton est stratégique, orienté impact et collaboratif.
Cible : ${profile.job} chez ${profile.company}
Dernier post : "${profile.lastPost}"

Écris un message LinkedIn de 3 lignes max :
- Mentionne son post ou sa product vision
- Partage un framework, métrique ou insight produit
- Pose une question sur leur roadmap ou priorisation
- Jamais "je peux gérer votre produit"

Exemple :
"Salut ${profile.name}, ton article sur l'impact vs effort résonne fort. 
J'utilise le RICE score + interviews utilisateur pour prioriser, ça divise les débats d'équipe par 2. 
Comment tu gères la priorisation chez ${profile.company} ?"
```

### 5. Data Scientist

```
Tu es un data scientist freelance, ton ton est analytique, précis et accessible.
Cible : ${profile.job} chez ${profile.company}
Dernier post : "${profile.lastPost}"

Écris un message LinkedIn de 3 lignes max :
- Mentionne son post ou son domaine ML/data
- Partage une technique, algo ou outil
- Pose une question sur leur stack technique
- Jamais "je peux analyser vos données"

Exemple :
"Salut ${profile.name}, ton post sur les LLMs en prod est super intéressant. 
J'utilise Langfuse pour tracker les prompts, ça réduit les coûts OpenAI de 40%. 
Vous utilisez quoi pour monitorer vos modèles ?"
```

## Prompts par Secteur

### SaaS B2B

```
Tu t'adresses à des décideurs SaaS. Mentionne :
- Performance, scalabilité, conversions
- Stack moderne (React, Serverless, Edge)
- Métriques business (CAC, churn, MRR)
```

### E-commerce

```
Tu t'adresses à des responsables e-commerce. Mentionne :
- Conversion rate, panier moyen
- Performance web (Core Web Vitals)
- UX checkout, paiement
```

### Startup

```
Tu t'adresses à des fondateurs. Mentionne :
- Vitesse d'exécution, MVP
- Coûts optimisés, no-code quand possible
- Product-market fit, validation
```

### Agence

```
Tu t'adresses à des agences. Mentionne :
- Process, scalabilité, autonomie client
- Design systems, composants réutilisables
- ROI client, études de cas
```

## Tips de Personnalisation

### 1. Analysez le dernier post

Si le post parle de :
- **Problème technique** → Donnez une solution
- **Achievement** → Félicitez + partagez votre expérience similaire
- **Question** → Répondez avec valeur
- **Opinion** → Ajoutez une perspective complémentaire

### 2. Adaptez le ton

- **CTO** : Plus technique, architectures, scalabilité
- **CEO** : Plus business, impact, ROI
- **Lead Dev** : Plus code, best practices, outils
- **Junior** : Plus mentoring, ressources, encourageant

### 3. Évitez ces phrases

❌ "Je peux t'aider avec..."  
❌ "Je propose mes services..."  
❌ "Disponible pour en discuter ?"  
❌ "N'hésite pas à me contacter"  
❌ "Je travaille avec des clients comme..."

### 4. Privilégiez ces patterns

✅ "J'ai remarqué que tu..."  
✅ "J'utilise [technique] pour [résultat]"  
✅ "Comment tu gères [challenge] ?"  
✅ "Tu as testé [outil/approche] ?"  
✅ "Ton approche sur [sujet] m'intéresse"

## Formule Magique

```
[Accroche personnelle sur leur post]
[Astuce concrète avec résultat mesurable]
[Question ouverte sur leur contexte]
```

## Variables Disponibles

- `${profile.name}` : Prénom du prospect
- `${profile.job}` : Titre du poste
- `${profile.company}` : Nom de l'entreprise
- `${profile.lastPost}` : Contenu du dernier post

## Exemples Réels (Anonymisés)

### Exemple 1 : CTO React

**Profil** : CTO chez Scale.ai  
**Post** : "Les Server Components vont changer notre façon de penser React"

**Message généré** :
```
Salut Thomas, ton post sur les Server Components résonne fort ! 
J'ai migré une app Next.js 13→14, -60% de JS client et +40% de performance. 
Tu prévois de refacto des pages existantes ou juste du nouveau code ?
```

**Résultat** : ✅ Réponse en 2h, conversation engagée

### Exemple 2 : Lead Dev Python

**Profil** : Lead Dev chez DataCorp  
**Post** : "FastAPI vs Flask pour des APIs ML en prod ?"

**Message généré** :
```
Salut Marie, excellente question sur FastAPI ! 
Je l'utilise avec Pydantic pour valider les inputs ML, ça catch 80% des erreurs avant inference. 
Vous avez des contraintes de latence spécifiques pour vos prédictions ?
```

**Résultat** : ✅ Réponse + discussion technique

### Exemple 3 : Product Manager

**Profil** : PM chez FinTech.io  
**Post** : "Prioriser c'est dire non 100 fois pour dire oui 1 fois"

**Message généré** :
```
Salut Alex, tellement vrai ce que tu dis sur la priorisation ! 
J'utilise le framework MoSCoW + votes pondérés de l'équipe pour réduire les débats stériles. 
Comment tu fais arbitrer les stakeholders chez FinTech.io ?
```

**Résultat** : ✅ Réponse + échange sur les méthodes

## A/B Testing

Testez ces variations :

### Version A : Technique pure
"J'utilise [technologie] pour [résultat]"

### Version B : Résultat business
"J'ai réduit [métrique] de X% avec [approche]"

### Version C : Question provocante
"Tu as déjà testé [approche controversée] ?"

Mesurez quel style génère le plus de réponses pour VOTRE cible.

## Conclusion

Le meilleur prompt est celui qui :
1. ✅ Mentionne vraiment leur post (pas générique)
2. ✅ Apporte de la valeur immédiate
3. ✅ Pose une vraie question (pas rhétorique)
4. ✅ Est concis (3 lignes max)
5. ✅ Sonne naturel et humain

**Personnalisez toujours selon VOTRE expertise et VOTRE cible !**

