# Guide d'hébergement — Portfolio BIBA sur Vercel

Ce guide décrit le déploiement du portfolio Next.js sur Vercel, avec Supabase
comme base de données, authentification et stockage.

## 1. État des vérifications locales

| Vérification | Résultat |
| --- | --- |
| `npm install` | OK — 0 vulnérabilité |
| `npm run build` | OK — compilation Turbopack + TypeScript, 12 routes générées |
| `npm run typecheck` | OK — aucune erreur TypeScript |
| Page d'accueil `/` | 200 |
| `/espace-biba-gestion/login` | 200 |
| `/espace-biba-gestion` (non connecté) | Redirection vers la connexion |
| `/admin/...` | 404 volontaire (voir `src/proxy.ts`) |
| `GET /api/admin/login` | 405 (méthode non autorisée, attendu) |
| `POST /api/admin/login` en local | 401 avec de mauvais identifiants, 503 sans clé serveur |

> Le script `lint` d'origine (`next lint`) n'existe plus dans Next.js 16 : il a
> été remplacé par `npm run typecheck` dans `package.json`.

Version de Next.js installée : **16.5.0**. Node.js requis : **>= 20.9.0**
(choisir Node 22 LTS sur Vercel).

## 2. Prérequis

- Un compte [Vercel](https://vercel.com) (offre Hobby pour un usage personnel ;
  une offre Pro peut être requise si le site est considéré comme commercial).
- Le projet Supabase existant, avec accès au SQL Editor et aux clés API.
- Le code du projet dans un dépôt Git (GitHub, GitLab ou Bitbucket).
  Sur la machine actuelle, la commande `git` n'est pas installée : installer
  [Git for Windows](https://git-scm.com/download/win) ou utiliser GitHub Desktop.
  Le dossier `.git` est déjà présent dans le projet.
- Ne jamais committer `.env.local` ni la clé `service_role` (déjà ignorés par
  `.gitignore`).

## 3. Préparer Supabase avant le premier déploiement

### 3.1 Appliquer la migration du limiteur de connexion

Dans le **SQL Editor** du projet Supabase, exécuter le contenu de :

```
supabase/migrations/20261203193300_admin_login_rate_limit.sql
```

Cette migration crée la table protégée `admin_login_rate_limits` et la fonction
`claim_admin_login_attempt`. Sans elle, la connexion admin renvoie une erreur
503 « protection non configurée ».

### 3.2 Vérifier le reste de la configuration Supabase

- Tables existantes : `profil`, `competences`, `projets`, `parcours`,
  `liens_sociaux`, `messages`, `ressources`, `certifications`.
- Politiques RLS actives, y compris la fonction `is_admin()`.
- Utilisateur administrateur créé dans **Authentication > Users** et disposant
  du rôle `admin` attendu par `is_admin()`.
- Bucket public `portfolio` avec les dossiers `projects`, `resources`,
  `certifications`, `profile` ; types PDF/JPG/PNG/WebP jusqu'à 5 Mo.
- Optionnel : exécuter `supabase/seed_static_portfolio.sql` pour injecter le
  contenu statique de départ (ne remplace pas les lignes existantes).

### 3.3 Récupérer les clés

Dans **Project Settings > API** :

- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- clé publique `anon` / `publishable` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- clé `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (secrète, serveur uniquement)

## 4. Importer le projet dans Vercel

1. Pousser le code sur GitHub/GitLab/Bitbucket.
2. Dans Vercel : **Add New > Project**, puis sélectionner le dépôt.
3. Vercel détecte automatiquement Next.js. Laisser :
   - **Framework Preset** : Next.js
   - **Install Command** : `npm install` (le fichier `.npmrc` avec
     `legacy-peer-deps=true` est pris en compte)
   - **Build Command** : `npm run build`
   - **Output Directory** : valeur par défaut (`.next`)
   - **Node.js Version** : 22.x (ou >= 20.9)
4. Ne pas déployer tout de suite : ajouter d'abord les variables (étape 5).

## 5. Variables d'environnement Vercel

Dans **Project Settings > Environment Variables**, ajouter pour
**Production** et **Preview** :

| Variable | Exemple | Portée | Secret |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xxxx.supabase.co` | Publique | Non |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `sb_publishable_...` | Publique | Non |
| `NEXT_PUBLIC_SITE_URL` | `https://www.mon-domaine.com` | Publique | Non |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJ...` / `sb_secret_...` | Serveur | **Oui** |

Points importants :

- `NEXT_PUBLIC_SITE_URL` doit être l'URL finale **HTTPS**, sans slash final.
  Elle sert de `metadataBase` (SEO, Open Graph) et remplace la valeur locale
  `http://localhost:3000` encore présente dans `.env.local`.
- `next.config.mjs` lit `NEXT_PUBLIC_SUPABASE_URL` au build pour autoriser les
  images Supabase : la variable doit donc être définie **avant** le build.
- Les variables `NEXT_PUBLIC_*` sont intégrées au bundle au moment du build :
  toute modification nécessite un **redéploiement**.
- `SUPABASE_SERVICE_ROLE_KEY` ne doit jamais être préfixée par `NEXT_PUBLIC_`,
  ni exposée au navigateur, ni commitée.

## 6. Déployer

### Via l'interface Vercel

Cliquer sur **Deploy**. Le premier build prend généralement 1 à 3 minutes.

### Via la CLI (alternative sans dépôt Git)

```powershell
npm install -g vercel
vercel login
vercel          # déploiement de prévisualisation
vercel --prod   # déploiement de production
```

La CLI demande les variables manquantes ; sinon les ajouter avec
`vercel env add`.

## 7. Domaine personnalisé et Supabase Auth

1. **Vercel > Project > Settings > Domains** : ajouter le domaine
   (`mon-domaine.com` et éventuellement `www.mon-domaine.com`).
2. Chez le registrar, configurer les enregistrements DNS indiqués par Vercel
   (généralement `A` vers l'IP Vercel, ou `CNAME` vers `cname.vercel-dns.com`).
3. Mettre à jour `NEXT_PUBLIC_SITE_URL` avec le domaine final, puis
   **redéployer**.
4. Dans Supabase : **Authentication > URL Configuration**
   - **Site URL** : `https://www.mon-domaine.com`
   - **Redirect URLs** : ajouter `https://www.mon-domaine.com/**`
     (et éventuellement `https://*-<projet>.vercel.app/**` pour les previews).
5. Vérifier que les images et fichiers Supabase restent accessibles depuis le
   nouveau domaine (bucket public `portfolio`).

## 8. Vérifications après déploiement

- [ ] `https://mon-domaine.com` répond en 200 et s'affiche correctement.
- [ ] Les sections du portfolio se chargent (contenu Supabase ou contenu local).
- [ ] `https://mon-domaine.com/espace-biba-gestion/login` répond en 200.
- [ ] `/admin` renvoie bien 404 : c'est volontaire, l'accès passe par
      `/espace-biba-gestion`.
- [ ] Connexion admin réussie avec l'utilisateur ayant le rôle `admin`.
- [ ] Le formulaire de contact enregistre un message dans la table `messages`.
- [ ] Les téléversements d'images/PDF dans l'admin fonctionnent.
- [ ] Aucune erreur dans **Vercel > Logs** (Runtime et Build).
- [ ] Le HTML envoyé au navigateur ne contient pas `service_role`.
- [ ] Les balises Open Graph utilisent le bon domaine.
- [ ] Le sélecteur **FR / EN** traduit tout le site et le choix est conservé au rechargement.

## 8.1 Langue FR / EN

Le site est traduit côté serveur :

- Le choix du visiteur est stocké dans le cookie `biba-locale` (`fr` par défaut).
- Le sélecteur de l'en-tête appelle une Server Action (`src/lib/i18n/actions.ts`)
  qui écrit le cookie et rafraîchit la page.
- Les textes de l'interface passent par `t()` ; le contenu chargé depuis Supabase
  passe par `localize()`. Le dictionnaire FR → EN se trouve dans
  `src/lib/i18n/index.ts`.
- Un texte modifié plus tard dans l'admin reste en français s'il n'existe pas
  dans le dictionnaire : il suffit d'ajouter sa traduction dans ce fichier.

Aucune colonne anglaise n'est nécessaire dans Supabase.

## 9. Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| Connexion admin : 503 « protection non configurée » | Migration absente ou `SUPABASE_SERVICE_ROLE_KEY` manquante | Appliquer la migration, ajouter la clé serveur, redéployer |
| `/admin` renvoie 404 | Comportement intentionnel de `src/proxy.ts` | Utiliser `/espace-biba-gestion` |
| `NEXT_PUBLIC_SITE_URL` invalide / build en erreur | URL non valide dans `new URL(...)` | Mettre une URL HTTPS complète et valider |
| Images Supabase bloquées | URL Supabase absente au build | Ajouter `NEXT_PUBLIC_SUPABASE_URL` puis redéployer |
| Variables modifiées mais aucun effet | Variables `NEXT_PUBLIC_*` figées au build | Redéployer (Redeploy sans cache si besoin) |
| Portrait ou images différents entre local et prod | Supabase injoignable depuis Vercel : le site bascule sur le contenu local | Corriger les 4 variables (surtout `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY`) puis redéployer ; vérifier les logs `[portfolio] Supabase injoignable` |
| Build : peers/dépendances | Conflit de peer dependencies | `.npmrc` contient déjà `legacy-peer-deps=true` |
| `EADDRINUSE` en local | Port 3000 déjà utilisé | `npm run start -- -p 3100` ou fermer l'autre serveur |
| Connexion Supabase lente | Région Supabase éloignée | Choisir une région proche (Europe/Afrique de l'Ouest selon disponibilité) |

## 10. Mises à jour et retour arrière

- Chaque `git push` sur la branche de production déclenche un déploiement.
- Vercel conserve les déploiements précédents : **Deployments > ... >
  Promote to Production** (ou *Rollback*) pour revenir à une version stable.
- Après un changement de dépendances, valider en local :

```powershell
npm install
npm run typecheck
npm run build
```

- Après une modification de `.env.local`, redémarrer le serveur local.

## 11. Commandes utiles

```powershell
npm install            # installer les dépendances
npm run dev            # serveur de développement (http://localhost:3000)
npm run typecheck      # vérification TypeScript
npm run build          # build de production
npm run start          # servir le build (port 3000)
npm run start -- -p 3100  # servir sur un autre port
vercel                 # déploiement de prévisualisation
vercel --prod          # déploiement de production
vercel logs            # consulter les logs
```
