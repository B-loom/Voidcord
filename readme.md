<!--
  Fichier produit : readme.en.md et readme.fr.md sont les originaux,
  scripts/syncReadme.mjs les réunit ici à chaque compilation.
  Toute modification faite directement dans ce fichier sera perdue.
-->

<div align="center">

<img src="docs/icon.png" alt="Voidcord" width="120">

# Voidcord

**Your Discord accounts and your bots in one desktop app — one window per account, the same client for all of them.**

![Windows](https://img.shields.io/badge/Windows-1.3.2-7c5cff?logo=windows)
![Android](https://img.shields.io/badge/Android-in%20development-3ddc84?logo=android)
![Electron](https://img.shields.io/badge/made%20with-Electron-47848f?logo=electron)
[![Licence](https://img.shields.io/badge/licence-GPL--3.0-e879f9)](LICENSE)

🌌 **Website / Site : [b-loom.github.io/Voidcord](https://b-loom.github.io/Voidcord/)**

**[English](#english)** · **[Français](#francais)**

</div>

---

<a name="english"></a>

## 🇬🇧 English

Voidcord is a desktop Discord client that brings **your Discord accounts** and **your bots**
together in one application: one window per account, the same client for all of them.

---

## ⚠️ Read this before using Voidcord

> **This project was written with [Claude](https://claude.ai), Anthropic's assistant.**

> **I am responsible for nothing.** Not for a disabled or banned account, not for a deleted
> bot, not for lost data, not for your computer crashing, not for anything else that
> happens while using Voidcord. You use it at your own risk.

> **A third-party client goes against Discord's terms of service.** Logging in with a user
> account from anything other than the official client can get that account disabled. Bots
> use the official API and do not have this problem.

> **Voidcord is not an original project.** It is a modified version of
> **[aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient)**,
> which deserves all the credit for the underlying work. Thank you to its author.

> **Discord updates do not come from me.** When Discord changes and the client breaks, I
> wait for **aiko-chan-ai** to publish an update to the original project, then carry it
> over here. So time can pass between something breaking and it being fixed.

---

## 💬 A word from Bloom

> Hello! I'm Bloom. I created this project because I had come across
> [aiko-chan-ai](https://github.com/aiko-chan-ai/DiscordBotClient)'s project three years ago already. I wanted to
> modify it my own way and turn it into my own Discord client, but I did not have Claude
> yet, so I could not. Today, I can finally do it my way, and I am really happy about it.
> Thank you to [aiko-chan-ai](https://github.com/aiko-chan-ai/DiscordBotClient) and to **[Claude](https://claude.ai)**!

## 🚧 Where is Voidcord at?

> Right now, I am spending almost all my time on
> **[YOUlauncher](https://github.com/B-loom/YOUlauncher)**, my Minecraft launcher written in
> Rust. **Until I have finished all of its versions, Voidcord will not move forward much.**
> But I am not giving it up: as soon as YOUlauncher is done, I will get back to Voidcord.

> **Version 1.3.3 is still coming, and it will be better.** It will bring a lot of new
> features, and it will be improved even beyond what was planned. Its release date is not
> set yet.

## 📈 Progress

**🖥️ Windows** — ✅ available: Voidcord 1.3.2

<img src=".github/readme/avancement-windows.svg" width="460" alt="Windows: 100 %">

**📱 Android** — 🛠️ in development: [Voidcord Apk](https://github.com/B-loom/Voidcord/tree/main/apk), not released yet

<img src=".github/readme/avancement-android.svg" width="460" alt="Android: in development">

**🚀 Voidcord 1.3.3** — ⏸️ paused while I finish YOUlauncher

<img src=".github/readme/avancement-1.3.3.svg" width="460" alt="Voidcord 1.3.3: paused">

---

## 🗂️ Versions

| Version | Released | What it brings | Download | Status |
|:--|:--|:--|:--|:--|
| **Voidcord 1.3.3** | coming | A lot of new features | ⚪ Not out yet | ⏸️ **Paused** |
| **Voidcord 1.3.2** | 04/12/2026 | Based on **DiscordBotClient 3.10.7** · fonts, call encryption, attachments and microphone fixed | 🟢 [Available](https://github.com/B-loom/Voidcord/releases/tag/v1.3.2) | 💜 **Latest** |
| **Voidcord 1.3.1** | 09/11/2026 | Nebula becomes Voidcord | 🟢 [Available](https://github.com/B-loom/Voidcord/releases/tag/v1.3.1) | 🟡 Update recommended |
| **Nebula 1.2.4 → 1.2.9** | 29/10 → 07/11/2026 | The first versions, under the old name | 🟢 [Available](https://github.com/B-loom/Voidcord/releases) | 🔴 No longer supported: install Voidcord |

💜 latest version · 🟡 still works, update when you want · 🔴 no longer supported ·
⏸️ paused. Voidcord offers the update itself when it starts.

---

## 🌐 The website

**https://b-loom.github.io/Voidcord/**

Download, documentation, what's new and licence, all in one place.

## 📥 Installing

Download the latest installer from the website or from the
[Releases](https://github.com/B-loom/Voidcord/releases) page, then run it.
It lets you choose the install folder and creates the usual shortcuts.

Windows will probably show a warning on launch: the application is not signed with a paid
certificate. Go through "More info", then "Run anyway".

## 🔑 Signing in

### With a Discord account

Open the login window — from the link under the sign-in button, from "Add an account", or
from Voidcord's icon in the system tray. Enter your email address and your password; Voidcord
handles the rest:

- the captcha, in a window of its own;
- two-factor authentication, by app, by SMS or by backup code.

You can also paste an account token directly if you already have one.

Only the token is kept, in the `accounts.json` file inside Voidcord's data folder, on this
computer. **Your password is never saved** and never leaves the login window.

### With a bot

Paste the bot's token on the login screen. Remember to enable the **MessageContent** intent
in your application's settings on the developer portal, otherwise the client will show
empty messages.

## 🪟 Several accounts at once

Every saved account opens in its own window, with its own session: one user account and ten
bots can run side by side without getting in each other's way. The "Open in a new window"
button in the login window does this.

In the account picker, user accounts and bots are listed under two separate headings.

## 🤖 What a bot cannot do

A bot has no Nitro, no subscription and no payment method; it has no friends and no direct
messages in the usual sense, and it cannot join a server from a client — only the server
owner can add it, through its OAuth invite link.

The pages concerned are not hidden: they explain why they are of no use here. With a user
account, the usual Discord client comes back.

## ✨ What Voidcord adds

- **Game detection**: the game you are playing shows on your profile, without the official
  client.
- **Message editor**: embeds, buttons, files and an emoji catalogue, for bots. The older,
  simpler embed editor is still available in the BotClient plugin's settings.
- **Appearance**: a plugin to change the displayed name and pick your badges. Purely
  visual, nothing is sent to Discord.
- **Interface in French or English**, error messages included.

## ⚙️ Settings

Right-click the icon in the system tray, then **Settings**, to open the settings window:
startup screen style, encrypted DNS and which provider, system proxy, guilds per shard,
automatic update checks. A search box at the top of the window finds a setting by name.

Some settings only take effect on the next launch; the window says so for each of them.

## 🔄 Updates

Shortly after starting, Voidcord checks whether a newer version exists on this repository's
releases page. If there is one, a notification tells you and the update downloads in the
background; it installs when you close the application.

This check can be turned off in the settings; the manual check, from the **Voidcord** tab,
remains available.

Each version's changes are in the client's **Voidcord → What's new** tab, and this page is
the text you are reading in **Voidcord → Documentation**.

---

## 🐞 A bug, a question?

Tell me on GitHub: **[open an issue](https://github.com/B-loom/Voidcord/issues/new)**.

For a bug, say what you were doing, what happened,
your Voidcord version, and whether you were signed in with an account or with a bot — the
two do not follow the same path through the application, and the answer depends on it.
**Never post** your password or your tokens.

### Credits

Voidcord stands on the work of these projects. Thank you to their authors.

| Project | What Voidcord uses | Licence |
| --- | --- | --- |
| [aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient) | The whole base: the local server, the client, bot sign-in | GPL-3.0 |
| [Vencord](https://github.com/Vendicated/Vencord) | The plugin system Voidcord's screens run on | GPL-3.0 |
| [Electron](https://www.electronjs.org) | The desktop window | MIT |
| [nodejs-mobile](https://github.com/nodejs-mobile/nodejs-mobile) | Node.js in the Android version | MIT |
| [Claude](https://claude.ai) (Anthropic) | Helped write and test the code of this project | — |

### Building

- Dependencies and the Vencord clone: `npm run requirement`.
- Application, installer and website: `npm run build` → `dist\Voidcord-win-x64.exe`.
- Run from source: `npm run test:app`.
- Android version: see [docs/ANDROID.md](docs/ANDROID.md).

## 📜 Licence and credits

Original work: **[aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient)**.
Voidcord is a personal modification of it, written with Claude, and distributed under the
GPL-3.0 licence.

Discord is a trademark of Discord Inc. Voidcord is not affiliated with or endorsed by
Discord.

---

<a name="francais"></a>

## 🇫🇷 Français

Voidcord est un client Discord de bureau qui réunit **tes comptes Discord** et **tes bots**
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

> **La 1.3.3 arrive quand même, et en mieux.** Elle apportera beaucoup de nouvelles
> fonctionnalités, et elle sera encore plus améliorée que ce qui était prévu. Sa date de
> sortie n'est pas encore fixée.

## 📈 Avancement

**🖥️ Windows** — ✅ disponible : Voidcord 1.3.2

<img src=".github/readme/avancement-windows.svg" width="460" alt="Windows : 100 %">

**📱 Android** — 🛠️ en développement : [Voidcord Apk](https://github.com/B-loom/Voidcord/tree/main/apk), pas encore publiée

<img src=".github/readme/avancement-android.svg" width="460" alt="Android : en développement">

**🚀 Voidcord 1.3.3** — ⏸️ en pause, le temps de finir YOUlauncher

<img src=".github/readme/avancement-1.3.3.svg" width="460" alt="Voidcord 1.3.3 : en pause">

---

## 🗂️ Versions

| Version | Sortie | Ce qu'elle apporte | Téléchargement | Statut |
|:--|:--|:--|:--|:--|
| **Voidcord 1.3.3** | à venir | Beaucoup de nouvelles fonctionnalités | ⚪ Pas encore sortie | ⏸️ **En pause** |
| **Voidcord 1.3.2** | 04/12/2026 | Base **DiscordBotClient 3.10.7** · polices, chiffrement des appels, pièces jointes et micro réparés | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases/tag/v1.3.2) | 💜 **Dernière** |
| **Voidcord 1.3.1** | 09/11/2026 | Nebula devient Voidcord | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases/tag/v1.3.1) | 🟡 Mise à jour conseillée |
| **Nebula 1.2.4 → 1.2.9** | 29/10 → 07/11/2026 | Les premières versions, sous l'ancien nom | 🟢 [Disponible](https://github.com/B-loom/Voidcord/releases) | 🔴 Plus suivie : installe Voidcord |

💜 dernière version · 🟡 fonctionne encore, mets à jour quand tu veux · 🔴 plus suivie ·
⏸️ en pause. Voidcord te propose lui-même la mise à jour à son démarrage.

---

## 🌐 Le site

**https://b-loom.github.io/Voidcord/**

Téléchargement, documentation, nouveautés et licence, au même endroit.

## 📥 Installer

Télécharge l'installateur de la dernière version depuis le site ou depuis la page
[Releases](https://github.com/B-loom/Voidcord/releases), puis lance-le.
Il te laisse choisir le dossier d'installation et crée les raccourcis habituels.

Windows affichera probablement un avertissement au lancement : l'application n'est pas
signée par un certificat payant. Passe par « Informations complémentaires » puis
« Exécuter quand même ».

## 🔑 Se connecter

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

### Crédits

Voidcord repose sur le travail de ces projets. Merci à leurs auteurs.

| Projet | Ce que Voidcord en utilise | Licence |
| --- | --- | --- |
| [aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient) | Toute la base : le serveur local, le client, la connexion des bots | GPL-3.0 |
| [Vencord](https://github.com/Vendicated/Vencord) | Le système de plugins sur lequel tournent les écrans de Voidcord | GPL-3.0 |
| [Electron](https://www.electronjs.org) | La fenêtre de bureau | MIT |
| [nodejs-mobile](https://github.com/nodejs-mobile/nodejs-mobile) | Node.js dans la version Android | MIT |
| [Claude](https://claude.ai) (Anthropic) | A aidé à écrire et à tester le code du projet | — |

### Compiler

- Dépendances et clone de Vencord : `npm run requirement`.
- Application, installateur et site : `npm run build` → `dist\Voidcord-win-x64.exe`.
- Lancer depuis les sources : `npm run test:app`.
- Version Android : voir [docs/ANDROID.md](docs/ANDROID.md).

## 📜 Licence et crédits

Travail d'origine : **[aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient)**.
Voidcord en est une modification personnelle, écrite avec Claude, et distribuée sous
licence GPL-3.0.

Discord est une marque de Discord Inc. Voidcord n'est ni affilié à Discord, ni approuvé
par Discord.

---

### 👀 Project views · Vues du projet

<img src="https://count.getloli.com/@B-loom-Voidcord?name=B-loom-Voidcord&theme=moebooru&padding=7&offset=0&align=top&scale=1&pixelated=1&darkmode=auto" alt="Voidcord view counter"/>
