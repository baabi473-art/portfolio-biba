export type Locale = 'fr' | 'en';

export const LOCALE_COOKIE = 'biba-locale';
export const SUPPORTED_LOCALES: Locale[] = ['fr', 'en'];

export function normalizeLocale(value: string | null | undefined): Locale {
  return value === 'en' ? 'en' : 'fr';
}

/**
 * Traductions français → anglais.
 * Les textes absents de ce dictionnaire restent affichés en français
 * (par exemple un contenu modifié depuis l'administration).
 */
const en: Record<string, string> = {
  // Navigation & interface générale
  'Accueil': 'Home',
  'À propos': 'About',
  'Compétences': 'Skills',
  'Projets': 'Projects',
  'Parcours': 'Journey',
  'Contact': 'Contact',
  'Menu': 'Menu',
  'Fermer le menu': 'Close menu',
  'Ouvrir le menu': 'Open menu',
  'Fermer': 'Close',
  'Changer de thème': 'Toggle theme',
  'Changer de langue': 'Change language',
  'Langue': 'Language',
  'Navigation principale': 'Main navigation',
  'Navigation de pied de page': 'Footer navigation',
  'Progression de lecture': 'Reading progress',
  'Aller au contenu': 'Skip to content',
  'Revenir en haut de la page': 'Back to top',
  'BIBA — Retour à l’accueil': 'BIBA — Back to home',
  'Me contacter': 'Contact me',
  'Mon CV': 'My CV',
  'Télécharger mon CV': 'Download my CV',
  'Télécharger le CV': 'Download CV',
  'Tous droits réservés.': 'All rights reserved.',

  // Identité
  'Référente Digitale': 'Digital Specialist',
  'Référente digitale — Dakar, Sénégal': 'Digital specialist — Dakar, Senegal',
  'Dakar, Sénégal': 'Dakar, Senegal',
  'En formation à Sonatel Academy depuis février 2026':
    'Training at Sonatel Academy since February 2026',
  'BIBA — Yaye Abibatou Bâ | Référente Digitale à Dakar':
    'BIBA — Yaye Abibatou Bâ | Digital Specialist in Dakar',
  'Portfolio de Yaye Abibatou Bâ (BIBA), référente digitale à Dakar : communication digitale, design graphique, création de contenus, audiovisuel et community management.':
    'Portfolio of Yaye Abibatou Bâ (BIBA), digital specialist in Dakar: digital communication, graphic design, content creation, audiovisual and community management.',
  'Portrait de': 'Portrait of',
  'E-mail': 'Email',
  'E-mail :': 'Email:',

  // Hero
  'Je transforme les idées en expériences digitales.':
    'I turn ideas into digital experiences.',
  'Créative et passionnée par le numérique, je conçois des contenus visuels et des stratégies de communication pour valoriser les projets et renforcer leur visibilité.':
    'Creative and passionate about digital, I design visual content and communication strategies that showcase projects and strengthen their visibility.',
  'Référente digitale, je transforme les idées en contenus visuels et en stratégies de communication qui donnent de la visibilité aux projets.':
    'As a digital specialist, I turn ideas into visual content and communication strategies that give projects visibility.',
  'Découvrir mes projets': 'View my projects',
  'Restons connectés': 'Let’s connect',
  'Spécialisée en': 'Specialized in',
  'Audiovisuel': 'Audiovisual',
  'En poste': 'Employed',
  'En stage': 'Internship',
  'Disponible en freelance': 'Available for freelance',
  'Disponible': 'Available',

  // Statistiques
  'Projets académiques et pratiques présentés':
    'Academic and hands-on projects showcased',
  'Domaines de compétences complémentaires': 'Complementary skill areas',
  'Formation en cours à Sonatel Academy': 'Currently training at Sonatel Academy',

  // À propos
  'Créative par nature. Précise par méthode.': 'Creative by nature. Precise by method.',
  'En formation de référente digitale à Sonatel Academy, je développe mes compétences en communication digitale, design graphique, création de contenus et gestion de projets numériques.':
    'Currently training as a digital specialist at Sonatel Academy, I am developing my skills in digital communication, graphic design, content creation and digital project management.',
  'À travers mes projets académiques et mes expériences pratiques, je participe à la conception d’identités visuelles, à la réalisation de supports de communication et au développement de stratégies digitales.':
    'Through my academic projects and practical experience, I take part in designing visual identities, producing communication materials and developing digital strategies.',
  'Curieuse, créative et organisée, j’aime transformer les idées en projets concrets et contribuer à leur visibilité.':
    'Curious, creative and organized, I enjoy turning ideas into concrete projects and helping them gain visibility.',
  'Transformer les idées en projets concrets, et donner aux projets la visibilité qu’ils méritent.':
    'Turning ideas into concrete projects, and giving projects the visibility they deserve.',
  'Créative': 'Creative',
  'Organisée': 'Organized',
  'Rigoureuse': 'Rigorous',
  'Assidue': 'Dedicated',
  'Esprit d’équipe': 'Team player',
  'Contribuer à la visibilité et au développement digital des projets et des entreprises.':
    'Helping projects and businesses gain visibility and grow digitally.',
  'Profil créatif': 'Creative profile',
  'Mon objectif': 'My goal',
  'Découvrir mes compétences': 'Explore my skills',

  // Compétences
  'Des compétences complémentaires pour donner vie à vos projets':
    'Complementary skills to bring your projects to life',
  'De l’idée à la diffusion : design graphique, communication digitale, création de contenus, audiovisuel et gestion de projets.':
    'From idea to launch: graphic design, digital communication, content creation, audiovisual and project management.',
  'Design graphique': 'Graphic design',
  'Création d’identités visuelles, de chartes graphiques et de supports de communication.':
    'Creating visual identities, brand guidelines and communication materials.',
  'Création d’identité visuelle': 'Visual identity design',
  'Charte graphique': 'Brand guidelines',
  'Supports de communication': 'Communication materials',
  'Création de contenus': 'Content creation',
  'Création de contenu': 'Content creation',
  'Conception de contenus éditoriaux et visuels pensés pour les supports et les publics ciblés.':
    'Designing editorial and visual content tailored to the right channels and audiences.',
  'Ligne éditoriale': 'Editorial line',
  'Contenus pour les réseaux sociaux': 'Social media content',
  'Montage vidéo & audiovisuel': 'Video editing & audiovisual',
  'Montage vidéo, captation audiovisuelle et création de contenus animés.':
    'Video editing, audiovisual filming and animated content creation.',
  'Montage vidéo': 'Video editing',
  'Captation audiovisuelle': 'Audiovisual filming',
  'Captation': 'Filming',
  'Communication digitale': 'Digital communication',
  'Stratégie de communication digitale, ligne éditoriale, création et planification de contenus.':
    'Digital communication strategy, editorial line, content creation and scheduling.',
  'Stratégie de communication digitale': 'Digital communication strategy',
  'Planification des publications': 'Content scheduling',
  'Community Management': 'Community management',
  'Community management': 'Community management',
  'Animation de communautés, gestion des réseaux sociaux et analyse des performances.':
    'Community engagement, social media management and performance analysis.',
  'Animation de communautés': 'Community engagement',
  'Gestion des réseaux sociaux': 'Social media management',
  'Publication de contenus': 'Content publishing',
  'Analyse des performances': 'Performance analysis',
  'Gestion de projets digitaux': 'Digital project management',
  'Gestion de projets, organisation du travail et collaboration avec les équipes.':
    'Project management, work organization and collaboration with teams.',
  'Gestion de projets': 'Project management',
  'Travail en équipe': 'Teamwork',
  'UX/UI Design': 'UX/UI Design',
  'Conception de parcours et d’interfaces clairs, cohérents et agréables à utiliser.':
    'Designing clear, consistent and enjoyable user journeys and interfaces.',
  'Maquettes': 'Wireframes',
  'Prototypage': 'Prototyping',
  'Principes UX/UI': 'UX/UI principles',
  'Voir mes projets': 'View my projects',
  'Voir le projet': 'View project',
  'Design graphique / Projet digital': 'Graphic design / Digital project',
  'Branding / Design graphique': 'Branding / Graphic design',
  'Communication digitale / Community Management': 'Digital communication / Community management',
  'Audiovisuel / Communication': 'Audiovisual / Communication',
  'Design graphique / Communication digitale': 'Graphic design / Digital communication',
  'Application mobile / UX/UI Design': 'Mobile app / UX/UI Design',

  // Projets
  'Conception d’une solution digitale pour les JOJ Dakar 2026':
    'Designing a digital solution for the Dakar 2026 Youth Olympic Games',
  'Participation à la conception d’une solution digitale pour les Jeux Olympiques de la Jeunesse Dakar 2026.':
    'Took part in designing a digital solution for the Dakar 2026 Youth Olympic Games.',
  'Conception de l’identité visuelle': 'Visual identity design',
  'Création de supports de communication graphique': 'Creating graphic communication materials',
  'Réalisation de visuels adaptés au projet': 'Producing visuals tailored to the project',
  'Organisation et répartition des tâches': 'Organizing and assigning tasks',
  'Suivi du projet selon une approche agile': 'Tracking the project with an agile approach',
  'Collaboration avec l’équipe': 'Collaborating with the team',
  'Identité visuelle': 'Visual identity',
  'Gestion de projet agile': 'Agile project management',
  'Travail d’équipe': 'Teamwork',
  'Identité visuelle d’une plateforme de restauration digitale':
    'Visual identity for a digital food platform',
  'Conception de l’identité visuelle d’une plateforme fictive de restauration digitale.':
    'Designed the visual identity for a fictional digital food platform.',
  'Création du logo': 'Logo design',
  'Définition de l’univers graphique': 'Defining the visual universe',
  'Réalisation du moodboard': 'Creating the moodboard',
  'Élaboration de la charte graphique': 'Developing the brand guidelines',
  'Conception de l’icône de l’application': 'Designing the app icon',
  'Création de cartes de visite': 'Business card design',
  'Supports de communication pour les réseaux sociaux': 'Social media communication materials',
  'Déclinaison de l’identité sur différents supports':
    'Adapting the identity across different media',
  'Logo': 'Logo',
  'Moodboard': 'Moodboard',
  'Iconographie': 'Iconography',
  'Branding': 'Branding',
  'Supports sociaux': 'Social media assets',
  'Branding et Community Management': 'Branding and community management',
  'Participation à la conception de l’identité visuelle et au développement de la communication digitale de Waslia Digital Agency.':
    'Took part in designing the visual identity and developing the digital communication of Waslia Digital Agency.',
  'Déclinaison sur les plateformes digitales': 'Adapting the identity across digital platforms',
  'Élaboration d’une stratégie de communication': 'Developing a communication strategy',
  'Définition de la ligne éditoriale': 'Defining the editorial line',
  'Publication et diffusion': 'Publishing and distribution',
  'Animation des communautés': 'Engaging communities',
  'Actions visant à renforcer la visibilité de l’agence':
    'Actions to strengthen the agency’s visibility',
  'Stratégie de communication': 'Communication strategy',
  'Planification': 'Planning',
  'Réalisation audiovisuelle': 'Audiovisual production',
  'Réalisation audiovisuelle et communication': 'Audiovisual production and communication',
  'Participation à la réalisation d’un clip musical et à la valorisation de son processus de production.':
    'Took part in producing a music video and showcasing its production process.',
  'Captation des coulisses du tournage': 'Filming behind the scenes',
  'Suivi des différentes étapes de production': 'Following the different production stages',
  'Création de contenus de communication': 'Creating communication content',
  'Diffusion sur les plateformes digitales': 'Distribution on digital platforms',
  'Promotion et valorisation du clip': 'Promoting and showcasing the video',
  'Coordination avec l’équipe de production': 'Coordinating with the production team',
  'Production audiovisuelle': 'Audiovisual production',
  'Contenus de communication': 'Communication content',
  'Diffusion digitale': 'Digital distribution',
  'Coordination': 'Coordination',
  'BIRIMA — L’Héritage du Cayor': 'BIRIMA — The Legacy of Cayor',
  'Visuel teaser annonçant la sortie prochaine du projet':
    'Teaser visual announcing the upcoming release',
  'Visuel de présentation de BIRIMA — L’Héritage du Cayor, bientôt disponible.':
    'Presentation visual for BIRIMA — The Legacy of Cayor, coming soon.',
  'Création d’un visuel teaser pour le projet BIRIMA':
    'Creating a teaser visual for the BIRIMA project',
  'Conception d’un support de communication pour annoncer sa sortie':
    'Designing a communication piece to announce its release',
  'Communication visuelle': 'Visual communication',
  'Boutique en ligne d’une marque de mode contemporaine, élégante et minimaliste':
    'Online store for a contemporary, elegant and minimalist fashion brand',
  'INA propose un vestiaire contemporain aux coupes précises, aux matières choisies et aux séries limitées. InaStore permet de découvrir les collections, consulter les produits, choisir une taille, ajouter au panier et suivre l’actualité de la marque.':
    'INA offers a contemporary wardrobe with precise cuts, carefully selected materials and limited editions. InaStore lets visitors discover collections, browse products, choose a size, add to cart and follow the brand’s news.',
  'Présentation des collections et des produits en séries limitées':
    'Presenting collections and limited-edition products',
  'Parcours d’achat avec consultation des produits, choix de taille et ajout au panier':
    'Shopping journey with product browsing, size selection and add-to-cart',
  'Mise en valeur de l’univers éditorial et de l’actualité de la marque':
    'Highlighting the editorial universe and the brand’s news',
  'E-commerce': 'E-commerce',
  'Design éditorial': 'Editorial design',
  'Mode': 'Fashion',
  'Application mobile de recherche d’activités de loisirs à Dakar':
    'Mobile app for finding leisure activities in Dakar',
  'Yengu aide les habitants de Dakar à trouver une activité de loisirs adaptée à leurs envies, leur budget, leur quartier et leurs disponibilités. Le projet vise à rendre la recherche simple, rapide et agréable, même pour un premier utilisateur.':
    'Yengu helps people in Dakar find a leisure activity that matches their interests, budget, neighborhood and availability. The project aims to make searching simple, fast and enjoyable, even for first-time users.',
  'Création du logo et définition de l’identité visuelle':
    'Creating the logo and defining the visual identity',
  'Définition d’une palette de couleurs et d’une hiérarchie typographique':
    'Defining a color palette and typographic hierarchy',
  'Réalisation d’un style guide et d’un design system avec des composants réutilisables':
    'Building a style guide and a design system with reusable components',
  'Conception d’un prototype Figma cliquable de 7 écrans : Accueil, Explorer, Filtres, Détail, Favoris, Organisateur et Profil':
    'Designing a clickable 7-screen Figma prototype: Home, Explore, Filters, Detail, Favorites, Organizer and Profile',
  'Prototype interactif': 'Interactive prototype',
  'Design system': 'Design system',
  'Explorer': 'Explore',
  'Filtres': 'Filters',
  'Détail': 'Detail',
  'Favoris': 'Favorites',
  'Organisateur': 'Organizer',
  'Profil': 'Profile',

  // Parcours
  'Formation & parcours': 'Education & journey',
  'Une formation professionnelle en cours à Sonatel Academy, complétée par un baccalauréat obtenu au Lycée Mixte DeLaFosse.':
    'Professional training currently underway at Sonatel Academy, complemented by a baccalaureate obtained at Lycée Mixte DeLaFosse.',
  'Depuis février 2026': 'Since February 2026',
  'Certificat Professionnel de Spécialisation en Référent Digital':
    'Professional Specialization Certificate — Digital Specialist',
  'École du Code Sonatel Academy': 'Sonatel Academy Coding School',
  'Mermoz, Dakar': 'Mermoz, Dakar',
  'Formation en communication digitale, création de contenus, design graphique, gestion de projets digitaux et outils numériques.':
    'Training in digital communication, content creation, graphic design, digital project management and digital tools.',
  'Outils numériques': 'Digital tools',
  'Octobre 2023 – Juillet 2024': 'October 2023 – July 2024',
  'Baccalauréat': 'Baccalaureate',
  'Lycée Mixte DeLaFosse': 'Lycée Mixte DeLaFosse',
  'Gueule Tapée, Dakar': 'Gueule Tapée, Dakar',
  'Obtention du baccalauréat au Lycée Mixte DeLaFosse, à Gueule Tapée, Dakar.':
    'Obtained the baccalaureate at Lycée Mixte DeLaFosse, in Gueule Tapée, Dakar.',
  'En cours': 'Ongoing',
  'Certifications': 'Certifications',
  'Vérifier le certificat': 'Verify certificate',

  // Vision
  'Ma vision': 'My vision',

  // Section projets
  'Portfolio': 'Portfolio',
  'Des idées devenues projets': 'Ideas turned into projects',
  'Une sélection de projets académiques et pratiques : identité visuelle, supports de communication, stratégie digitale et audiovisuel.':
    'A selection of academic and hands-on projects: visual identity, communication materials, digital strategy and audiovisual.',
  'Tous': 'All',
  'Filtrer les projets': 'Filter projects',
  'Missions réalisées': 'Missions completed',
  'Compétences mobilisées': 'Skills used',
  'Envie d’en savoir plus ?': 'Want to know more?',
  'Fermer la fenêtre du projet': 'Close project dialog',

  // Contact
  'Donnons vie à votre prochain projet.': 'Let’s bring your next project to life.',
  'Une question, une collaboration, un projet à rendre visible ? Écrivez-moi, je serai ravie d’en discuter.':
    'A question, a collaboration, a project that needs visibility? Write to me, I would be happy to discuss it.',
  'Votre message sera transmis directement. Vous pouvez aussi m’écrire par e-mail.':
    'Your message will be sent directly. You can also reach me by email.',
  'Téléphone': 'Phone',
  'Localisation': 'Location',
  'Disponible pour': 'Available for',
  'Retrouvez-moi': 'Find me',
  'Démarrons la conversation': 'Let’s start the conversation',
  'Prénom': 'First name',
  'Nom': 'Last name',
  'Adresse e-mail': 'Email address',
  'Sujet du message': 'Message subject',
  'Votre message': 'Your message',
  'Parlez-moi de votre projet': 'Tell me about your project',
  'Envoi en cours…': 'Sending…',
  'Envoyer le message': 'Send message',
  'Le message n’a pas pu être envoyé. Réessaie ou écris-moi directement.':
    'The message could not be sent. Please try again or write to me directly.',
  'Prise de contact —': 'Getting in touch —',
  'Nom :': 'Name:',
  'Votre logiciel de messagerie devrait s’ouvrir avec le message prérempli.':
    'Your email app should open with the message pre-filled.',
  'Merci ! Votre message a bien été envoyé.': 'Thank you! Your message has been sent.',
  'Sans configuration Supabase, votre messagerie s’ouvrira avec le message prérempli.':
    'Without Supabase configured, your email app will open with the message pre-filled.',

  // Pied de page
  'Prêt à collaborer ?': 'Ready to collaborate?',
  'Mon parcours en PDF': 'My journey in PDF',
  'Retrouvez mon profil, mes compétences et mes formations dans un document prêt à partager.':
    'Find my profile, skills and education in a document ready to share.',

  // Maintenance & 404
  'Le portfolio sera bientôt de retour.': 'The portfolio will be back soon.',
  'Le portfolio est en cours de mise à jour. Revenez très bientôt.':
    'The portfolio is being updated. Please come back soon.',
  'Page introuvable': 'Page not found',
  'Erreur 404': '404 error',
  'Cette page n’existe pas.': 'This page doesn’t exist.',
  'Le lien est peut-être incomplet, ou la page a été déplacée. Revenez à l’accueil pour découvrir le portfolio de BIBA.':
    'The link may be incomplete, or the page has moved. Go back home to discover BIBA’s portfolio.',
  'Retour à l’accueil': 'Back to home',
};

export function t(locale: Locale, french: string): string {
  if (locale === 'fr') return french;
  return en[french] ?? french;
}

/**
 * Traduit récursivement toutes les chaînes d'un contenu (y compris les données
 * venues de Supabase) en s'appuyant sur le dictionnaire. Les valeurs inconnues
 * restent inchangées.
 */
export function localize<T>(value: T, locale: Locale): T {
  if (locale === 'fr') return value;

  if (typeof value === 'string') {
    return (en[value] ?? value) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => localize(item, locale)) as T;
  }

  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = localize(item, locale);
    }
    return result as T;
  }

  return value;
}
