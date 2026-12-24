/* Copyright Elysia © 2025. All rights reserved */

/*
 * La documentation existe une fois par langue, et trois endroits la montrent : la page
 * « Documentation » du client, le site, et la page d'accueil du dépôt. Plutôt que de
 * recopier le même texte à la main et de le laisser dériver, les originaux sont
 * `readme.fr.md` et `readme.en.md`, et ce script les porte partout.
 *
 * - `readme.fr.md` → la constante README de docs.ts, lue par le client en français ;
 * - `readme.en.md` → README_EN de docs.en.ts, lue par le client en anglais ;
 * - les deux → `readme.md`, la page que GitHub affiche, anglais d'abord puis français.
 *
 * `readme.md` est donc un fichier produit : le modifier à la main ne sert à rien, il est
 * réécrit à la compilation suivante.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { horsGithub, pourGithub } from "./readmeGithub.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
/*
 * La documentation est écrite dans les sources versionnées, pas dans le clone : le
 * calque Voidcord est recopié sur le clone juste après, et y remettrait le texte d'avant.
 */
const composants = "voidcord/vencord/src/userplugins/botClient/components";

const FRANCAIS = path.join(root, "readme.fr.md");
const ANGLAIS = path.join(root, "readme.en.md");

// Le texte atterrit dans un littéral gabarit : les trois caractères qui le casseraient s'échappent
function echapper (texte) {
    return texte
        .split("\\").join("\\\\")
        .split("`").join("\\`")
        .split("${").join("\\${");
}

function ecrireSiChange (chemin, contenu) {
    if (fs.existsSync(chemin) && fs.readFileSync(chemin, "utf8") === contenu) return false;
    fs.writeFileSync(chemin, contenu);
    return true;
}

/**
 * Recopie un fichier Markdown dans une constante exportée, sans toucher au reste.
 * `suivante` est la constante qui vient après, et marque la fin du texte.
 */
function porter (source, cible, nom, suivante) {
    const texte = horsGithub(fs.readFileSync(source, "utf8"));
    const fichier = fs.readFileSync(cible, "utf8");

    const debut = fichier.indexOf(`export const ${nom} = \``);
    const fin = fichier.indexOf(`export const ${suivante} = \``);
    if (debut < 0 || fin < 0) {
        throw new Error(`${path.basename(cible)} n'expose plus ${nom} et ${suivante} comme attendu`);
    }

    const prochain = `${fichier.slice(0, debut)}export const ${nom} = \`${echapper(texte)}\`;\n\n${fichier.slice(fin)}`;
    return ecrireSiChange(cible, prochain);
}

/*
 * La page d'accueil du dépôt est lue par des gens qui ne parlent pas forcément français,
 * et GitHub n'affiche qu'un README : l'anglais passe donc devant, le français suit sous
 * un trait. Une en-tête commune, avec les badges et le lien vers chaque langue, évite
 * d'avoir à faire défiler pour trouver la sienne. Le badge de version suit package.json.
 */
function enTete () {
    const { version } = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

    return [
        '<div align="center">',
        "",
        '<img src="docs/icon.png" alt="Voidcord" width="120">',
        "",
        "# Voidcord",
        "",
        "**Your Discord accounts and your bots in one app, on Windows and Nintendo Switch.**",
        "",
        `![Windows](https://img.shields.io/badge/Windows-${version}-7c5cff?logo=windows)`,
        "![Nintendo Switch](https://img.shields.io/badge/Nintendo%20Switch-2.0.0-e60012)",
        "![Android](https://img.shields.io/badge/Android-in%20development-3ddc84?logo=android)",
        "![Electron](https://img.shields.io/badge/made%20with-Electron-47848f?logo=electron)",
        "[![Licence](https://img.shields.io/badge/licence-GPL--3.0-e879f9)](LICENSE)",
        "",
        "🌌 **Website / Site : [b-loom.github.io/Voidcord](https://b-loom.github.io/Voidcord/)**",
        "",
        "**[English](#english)** · **[Français](#francais)**",
        "",
        "</div>",
    ].join("\n");
}

function readmeDuDepot () {
    // Le titre de chaque langue doublerait celui de l'en-tête : il cède la place à un drapeau
    const sansTitre = (texte, drapeau) => pourGithub(texte).trimEnd().replace(/^# Voidcord\n/, `## ${drapeau}\n`);
    const anglais = sansTitre(fs.readFileSync(ANGLAIS, "utf8"), "🇬🇧 English");
    const francais = sansTitre(fs.readFileSync(FRANCAIS, "utf8"), "🇫🇷 Français");

    return [
        "<!--",
        "  Fichier produit : readme.en.md et readme.fr.md sont les originaux,",
        "  scripts/syncReadme.mjs les réunit ici à chaque compilation.",
        "  Toute modification faite directement dans ce fichier sera perdue.",
        "-->",
        "",
        enTete(),
        "",
        "---",
        "",
        '<a name="english"></a>',
        "",
        anglais,
        "",
        "---",
        "",
        '<a name="francais"></a>',
        "",
        francais,
        "",
    ].join("\n");
}

const change = [
    porter(FRANCAIS, path.join(root, composants, "docs.ts"), "README", "CHANGELOG"),
    porter(ANGLAIS, path.join(root, composants, "docs.en.ts"), "README_EN", "CHANGELOG_EN"),
    ecrireSiChange(path.join(root, "readme.md"), readmeDuDepot()),
].some(Boolean);

console.log(change
    ? "Documentation synchronisée depuis readme.fr.md et readme.en.md"
    : "Documentation déjà à jour");
