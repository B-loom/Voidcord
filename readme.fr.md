# Voidcord

Voidcord est un client Discord pour Windows et Nintendo Switch qui réunit **tes comptes Discord** et **tes bots**
dans une seule application : une fenêtre par compte, le même client pour tous.

---

## ⚠️ À lire avant d'utiliser Voidcord

> **Ce projet a été écrit avec [Claude](https://claude.ai), l'assistant d'Anthropic.**

> **Je ne suis responsable de rien.** Ni d'un compte désactivé ou banni, ni d'un bot
> supprimé, ni d'une perte de données, ni d'un plantage de ton ordinateur, ni de quoi que
> ce soit d'autre qui arriverait en utilisant Voidcord. Tu l'utilises à tes risques.

> **Un client tiers est contraire aux conditions d'utilisation de Discord.** Se connecter
> avec un compte utilisateur depuis autre chose que le client officiel peut entraîner la
> désactivation de ce compte. Les bots, eux, utilisent l'API officielle et ne posent pas
> ce problème.

> **⚠️ IMPORTANT : si tu peux, connecte-toi avec un deuxième compte, pas avec ton compte
> principal.** Le risque que Discord désactive un compte utilisé dans Voidcord est très petit,
> mais il existe, et personne ne peut garantir le contraire. C'est vrai sur Windows comme sur
> Switch.

> **Voidcord n'est pas un projet original.** C'est une version modifiée de
> **[aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient)**,
> à qui revient tout le travail de fond. Merci à l'auteur.

> **Les mises à jour de Discord ne viennent pas de moi.** Quand Discord change et que le
> client casse, j'attends que **aiko-chan-ai** publie une mise à jour du projet d'origine,
> puis je la reprends ici. Il peut donc s'écouler du temps entre le moment où quelque
> chose casse et le moment où c'est réparé.

---

## 💬 Le mot de Bloom

> Bonjour ! Je suis Bloom. J'ai créé ce projet parce que j'avais découvert celui
> d'[aiko-chan-ai](https://github.com/aiko-chan-ai/DiscordBotClient) il y a déjà trois ans. Je voulais le modifier
> à ma manière et en faire mon propre client Discord, mais je n'avais pas encore Claude,
> alors je ne pouvais pas. Aujourd'hui, je peux enfin le faire à ma façon, et j'en suis
> très content. Merci à [aiko-chan-ai](https://github.com/aiko-chan-ai/DiscordBotClient) et à
> **[Claude](https://claude.ai)** !

## 🚧 Où en est Voidcord ?

> En ce moment, je consacre presque tout mon temps à
> **[YOUlauncher](https://github.com/B-loom/YOUlauncher)**, mon launcher Minecraft écrit
> en Rust. **Tant que je n'aurai pas fini toutes ses versions, Voidcord n'avancera plus
> beaucoup.** Mais je ne l'abandonne pas : dès que YOUlauncher est terminé, je reprends
> Voidcord.

> **La version Nintendo Switch est sortie !** Voir « Installer », plus bas.

> **Sur Windows, la nouvelle version sortira bientôt.** Elle apportera beaucoup de nouvelles
> fonctionnalités, et elle sera encore plus améliorée que ce qui était prévu.

<!-- github -->
## 📈 Avancement

**🖥️ Windows** — ✅ disponible : Voidcord 1.3.2

<img src=".github/readme/avancement-windows.svg" width="460" alt="Windows : 100 %">

**🎮 Nintendo Switch** — ✅ disponible : [Voidcord 2.0.0 pour Switch](https://github.com/B-loom/Voidcord/releases/tag/switch-2.0.0)

**📱 Android** — 🛠️ en développement : [Voidcord Apk](https://github.com/B-loom/Voidcord/tree/main/apk), pas encore publiée

<img src=".github/readme/avancement-android.svg" width="460" alt="Android : en développement">

**🚀 Nouvelle version Windows** — 🔜 elle sortira bientôt

---

## 🗂️ Versions

| Version | Sortie | Ce qu'elle apporte | Téléchargement | Statut |
|:--|:--|:--|:--|:--|
| **Voidcord 2.0.0 pour Switch** | 24/12/2026 | La première version pour Nintendo Switch : le vrai Discord, les salons vocaux, le partage d'écran | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases/tag/switch-2.0.0) | 💜 **Dernière sur Switch** |
| **Nouvelle version Windows** | bientôt | Beaucoup de nouvelles fonctionnalités | ⚪ Pas encore sortie | 🔜 **Bientôt** |
| **Voidcord 1.3.2** | 04/12/2026 | Base **DiscordBotClient 3.10.7** · polices, chiffrement des appels, pièces jointes et micro réparés | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases/tag/v1.3.2) | 💜 **Dernière sur Windows** |
| **Voidcord 1.3.1** | 09/11/2026 | Nebula devient Voidcord | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases/tag/v1.3.1) | 🟡 Mise à jour conseillée |
| **Nebula 1.2.4 → 1.2.9** | 29/10 → 07/11/2026 | Les premières versions, sous l'ancien nom | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases) | 🔴 Plus suivie : installe Voidcord |

💜 dernière version · 🟡 fonctionne encore, mets à jour quand tu veux · 🔴 plus suivie ·
🔜 bientôt. Voidcord te propose lui-même la mise à jour à son démarrage.

---
<!-- /github -->

## 🌐 Le site

**https://b-loom.github.io/Voidcord/**

Téléchargement, documentation, nouveautés et licence, au même endroit.

## 📥 Installer

### 🪟 Windows

**La nouvelle version Windows sortira bientôt.** En attendant, la 1.3.2 est disponible.

1. Télécharge `Voidcord-win-x64.exe` depuis le site ou depuis la page [de la 1.3.2](https://github.com/B-loom/Voidcord/releases/tag/v1.3.2).
2. Lance-le. Windows affichera probablement un avertissement, car l'application n'est pas signée par un certificat payant : passe par « Informations complémentaires », puis « Exécuter quand même ».
3. Choisis le dossier d'installation. Les raccourcis habituels sont créés.

### 🎮 Nintendo Switch

Il faut une console débloquée, avec [Atmosphère](https://github.com/Atmosphere-NX/Atmosphere).

1. Télécharge [Voidcord-switch.zip](https://github.com/B-loom/Voidcord/releases/download/switch-2.0.0/Voidcord-switch.zip).
2. Décompresse-le à la racine de la carte SD. Tu dois y trouver `switch/Voidcord/Voidcord.nro` et le dossier `switch/Voidcord/navigateur`.
3. Sur la console, lance un jeu en maintenant **R** pour ouvrir le Homebrew Menu, puis choisis Voidcord. Ne passe pas par l'album : la console y donne trop peu de mémoire.
4. Pour un compte Discord : « Ajouter un compte », onglet « Compte », puis « Ouvrir Discord ». Le plus simple est de scanner le code QR avec l'application Discord de ton téléphone.

**Testé avec le firmware 23.0.1 et Atmosphère 1.12.3.** Voidcord devrait marcher sur beaucoup
d'autres versions, mais elles n'ont pas été essayées.

**Important : si tu peux, connecte-toi avec un deuxième compte.** Le risque que Discord
désactive ton compte est très petit, mais il existe.

## 🔑 Se connecter

Cette partie et les suivantes décrivent la version Windows.

### Avec un compte Discord

Ouvre la fenêtre de connexion — depuis le lien sous le bouton de connexion, depuis
« Ajouter un compte », ou depuis l'icône de Voidcord dans la barre des tâches. Saisis ton
adresse e-mail et ton mot de passe ; Voidcord s'occupe du reste :

- le captcha, dans une fenêtre dédiée ;
- la double authentification, par application, par SMS ou par code de secours.

Tu peux aussi coller directement un token de compte si tu en as déjà un.

Seul le token est conservé, dans le fichier `accounts.json` du dossier de données de
Voidcord, sur cet ordinateur. **Ton mot de passe n'est jamais enregistré** et ne quitte pas
la fenêtre de connexion.

### Avec un bot

Colle le token du bot sur l'écran de connexion. Pense à activer l'intent
**MessageContent** dans les paramètres de ton application sur le portail développeur,
sinon le client affichera des messages vides.

## 🪟 Plusieurs comptes à la fois

Chaque compte enregistré s'ouvre dans sa propre fenêtre, avec sa propre session : un
compte utilisateur et dix bots peuvent tourner côte à côte sans se gêner. Le bouton
« Ouvrir dans une nouvelle fenêtre » de la fenêtre de connexion s'en charge.

Dans le sélecteur de comptes, les comptes utilisateurs et les bots sont rangés sous deux
intitulés séparés.

## 🤖 Ce qu'un bot ne peut pas faire

Un bot n'a ni Nitro, ni abonnement, ni moyen de paiement ; il n'a pas d'amis et pas de
messages privés au sens habituel, et il ne peut pas rejoindre un serveur depuis un client
— seul le propriétaire du serveur peut l'ajouter, via son lien d'invitation OAuth.

Les pages concernées ne sont pas cachées : elles expliquent pourquoi elles ne servent à
rien ici. Avec un compte utilisateur, le client Discord habituel revient.

## ✨ Ce que Voidcord ajoute

- **Détection des jeux** : le jeu en cours apparaît sur le profil, sans le client officiel.
- **Éditeur de messages** : embeds, boutons, fichiers et catalogue d'émojis, pour les bots.
  L'ancien éditeur d'embed, plus simple, reste disponible dans les réglages du plugin
  BotClient.
- **Apparence** : un plugin pour changer le nom affiché et choisir ses badges. Purement
  visuel, rien n'est envoyé à Discord.
- **Interface en français ou en anglais**, y compris les messages d'erreur.

## ⚙️ Réglages

Un clic droit sur l'icône dans la zone de notification, puis **Paramètres**, ouvre la
fenêtre des réglages : style de l'écran de démarrage, DNS chiffré et choix du
fournisseur, proxy du système, nombre de serveurs par shard, recherche automatique des
mises à jour. Une recherche en haut de la fenêtre retrouve un réglage par son nom.

Certains réglages ne prennent effet qu'au lancement suivant ; la fenêtre le dit pour
chacun d'eux.

## 🔄 Mises à jour

Voidcord regarde, peu après son démarrage, s'il existe une version plus récente sur la page
des releases de ce dépôt. Si c'est le cas, une notification te le dit et la mise à jour se
télécharge en arrière-plan ; elle s'installe à la fermeture de l'application.

Cette recherche peut être coupée dans les réglages ; la recherche manuelle, depuis
l'onglet **Voidcord**, reste possible.

Les nouveautés de chaque version sont dans l'onglet **Voidcord → Nouveautés** du client, et
cette page est le texte que tu lis dans **Voidcord → Documentation**.

---

## 🐞 Un bug, une question ?

Dis-le-moi sur GitHub : **[ouvre une issue](https://github.com/B-loom/Voidcord/issues/new)**.

Pour un bug, dis ce que tu faisais, ce qui s'est passé,
ta version de Voidcord, et si tu étais connecté avec un compte ou avec un bot — les deux ne
suivent pas le même chemin dans l'application, et la réponse en dépend. **Ne poste jamais**
ton mot de passe ni tes tokens.

<!-- github -->
### Crédits

Voidcord repose sur le travail de ces projets. Merci à leurs auteurs.

| Projet | Ce que Voidcord en utilise | Licence |
| --- | --- | --- |
| [aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient) | Toute la base : le serveur local, le client, la connexion des bots | GPL-3.0 |
| [Vencord](https://github.com/Vendicated/Vencord) | Le système de plugins sur lequel tournent les écrans de Voidcord | GPL-3.0 |
| [Electron](https://www.electronjs.org) | La fenêtre de bureau | MIT |
| [Servo](https://servo.org) | Le navigateur de la version Switch | MPL-2.0 |
| [FFmpeg](https://ffmpeg.org) | Les vidéos de la version Switch | GPL-2.0 ou suivante |
| [devkitPro et libnx](https://devkitpro.org) | Les outils pour fabriquer la version Switch | plusieurs, dont ISC |
| [nodejs-mobile](https://github.com/nodejs-mobile/nodejs-mobile) | Node.js dans la version Android | MIT |
| [Claude](https://claude.ai) (Anthropic) | A aidé à écrire et à tester le code du projet | — |

### Compiler

- Dépendances et clone de Vencord : `npm run requirement`.
- Application, installateur et site : `npm run build` → `dist\Voidcord-win-x64.exe`.
- Lancer depuis les sources : `npm run test:app`.
- Version Android : voir [docs/ANDROID.md](docs/ANDROID.md).
<!-- /github -->

## 📜 Licence et crédits

Travail d'origine : **[aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient)**.
Voidcord en est une modification personnelle, écrite avec Claude, et distribuée sous
licence GPL-3.0.

Discord est une marque de Discord Inc. Voidcord n'est ni affilié à Discord, ni approuvé
par Discord.
