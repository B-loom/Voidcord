# Voidcord

Voidcord is a Discord client for Windows and Nintendo Switch that brings **your Discord accounts** and **your bots**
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

> **⚠️ IMPORTANT: if you can, sign in with a second account, not with your main one.** The risk
> of Discord disabling an account used in Voidcord is very small, but it exists, and nobody can
> promise otherwise. This is true on Windows and on Switch.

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

## 🚧 Where does Voidcord stand?

> Right now, I am spending almost all my time on
> **[YOUlauncher](https://github.com/B-loom/YOUlauncher)**, my Minecraft launcher written in
> Rust. **Until I have finished all of its versions, Voidcord will not move forward much.**
> But I am not giving it up: as soon as YOUlauncher is done, I will get back to Voidcord.

> **The Nintendo Switch version is out!** See "Installing" below.

> **On Windows, the new version is coming soon.** It will bring a lot of new features, and it
> will be improved even beyond what was planned.

<!-- github -->
## 📈 Progress

**🖥️ Windows** — ✅ available: Voidcord 1.3.2

<img src=".github/readme/avancement-windows.svg" width="460" alt="Windows: 100 %">

**🎮 Nintendo Switch** — ✅ available: [Voidcord 2.0.0 for Switch](https://github.com/B-loom/Voidcord/releases/tag/switch-2.0.0)

**📱 Android** — 🛠️ in development: [Voidcord Apk](https://github.com/B-loom/Voidcord/tree/main/apk), not released yet

<img src=".github/readme/avancement-android.svg" width="460" alt="Android: in development">

**🚀 New Windows version** — 🔜 coming soon

---

## 🗂️ Versions

| Version | Released | What it brings | Download | Status |
|:--|:--|:--|:--|:--|
| **Voidcord 2.0.0 for Switch** | 24/12/2026 | The first Nintendo Switch version: the real Discord, voice channels, screen sharing | 🟢 [Available](https://github.com/B-loom/Voidcord/releases/tag/switch-2.0.0) | 💜 **Latest on Switch** |
| **New Windows version** | soon | A lot of new features | ⚪ Not out yet | 🔜 **Coming soon** |
| **Voidcord 1.3.2** | 04/12/2026 | Based on **DiscordBotClient 3.10.7** · fonts, call encryption, attachments and microphone fixed | 🟢 [Available](https://github.com/B-loom/Voidcord/releases/tag/v1.3.2) | 💜 **Latest on Windows** |
| **Voidcord 1.3.1** | 09/11/2026 | Nebula becomes Voidcord | 🟢 [Available](https://github.com/B-loom/Voidcord/releases/tag/v1.3.1) | 🟡 Update recommended |
| **Nebula 1.2.4 → 1.2.9** | 29/10 → 07/11/2026 | The first versions, under the old name | 🟢 [Available](https://github.com/B-loom/Voidcord/releases) | 🔴 No longer supported: install Voidcord |

💜 latest version · 🟡 still works, update when you want · 🔴 no longer supported ·
🔜 coming soon. Voidcord offers the update itself when it starts.

---
<!-- /github -->

## 🌐 The website

**https://b-loom.github.io/Voidcord/**

Download, documentation, what's new and licence, all in one place.

## 📥 Installing

### 🪟 Windows

**The new Windows version is coming soon.** Until then, 1.3.2 is available.

1. Download `Voidcord-win-x64.exe` from the website or from the [1.3.2 page](https://github.com/B-loom/Voidcord/releases/tag/v1.3.2).
2. Run it. Windows will probably show a warning, because the application is not signed with a paid certificate: go through "More info", then "Run anyway".
3. Choose the install folder. The usual shortcuts are created.

### 🎮 Nintendo Switch

You need an unlocked console with [Atmosphère](https://github.com/Atmosphere-NX/Atmosphere).

1. Download [Voidcord-switch.zip](https://github.com/B-loom/Voidcord/releases/download/switch-2.0.0/Voidcord-switch.zip).
2. Extract it to the root of the SD card. You should find `switch/Voidcord/Voidcord.nro` and the `switch/Voidcord/navigateur` folder there.
3. On the console, start a game while holding **R** to open the Homebrew Menu, then choose Voidcord. Do not go through the Album: the console gives it too little memory.
4. For a Discord account: "Add an account", "Account" tab, then "Open Discord". The easiest way is to scan the QR code with the Discord app on your phone.

**Tested with firmware 23.0.1 and Atmosphère 1.12.3.** Voidcord should work on many other
versions, but they have not been tried.

**Important: if you can, sign in with a second account.** The risk of Discord disabling your
account is very small, but it exists.

## 🔑 Signing in

This part and the next ones describe the Windows version.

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

<!-- github -->
### Credits

Voidcord stands on the work of these projects. Thank you to their authors.

| Project | What Voidcord uses | Licence |
| --- | --- | --- |
| [aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient) | The whole base: the local server, the client, bot sign-in | GPL-3.0 |
| [Vencord](https://github.com/Vendicated/Vencord) | The plugin system Voidcord's screens run on | GPL-3.0 |
| [Electron](https://www.electronjs.org) | The desktop window | MIT |
| [Servo](https://servo.org) | The browser of the Switch version | MPL-2.0 |
| [FFmpeg](https://ffmpeg.org) | Videos in the Switch version | GPL-2.0 or later |
| [devkitPro and libnx](https://devkitpro.org) | The tools used to build the Switch version | several, including ISC |
| [nodejs-mobile](https://github.com/nodejs-mobile/nodejs-mobile) | Node.js in the Android version | MIT |
| [Claude](https://claude.ai) (Anthropic) | Helped write and test the code of this project | — |

### Building

- Dependencies and the Vencord clone: `npm run requirement`.
- Application, installer and website: `npm run build` → `dist\Voidcord-win-x64.exe`.
- Run from source: `npm run test:app`.
- Android version: see [docs/ANDROID.md](docs/ANDROID.md).
<!-- /github -->

## 📜 Licence and credits

Original work: **[aiko-chan-ai/DiscordBotClient](https://github.com/aiko-chan-ai/DiscordBotClient)**.
Voidcord is a personal modification of it, written with Claude, and distributed under the
GPL-3.0 licence.

Discord is a trademark of Discord Inc. Voidcord is not affiliated with or endorsed by
Discord.
