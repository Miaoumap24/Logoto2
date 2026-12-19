import { InteractionContextType, SlashCommandBuilder } from 'discord.js';

export const slashCommandDefinitions = [
  new SlashCommandBuilder()
    .setName('setup')
    .setDescription('Set up Logoto on this server (language, timezone, channels)')
    .setDescriptionLocalizations({
      fr: 'Configurer Logoto sur ce serveur (langue, fuseau horaire, salons)',
    })
    .setContexts(InteractionContextType.Guild),

  new SlashCommandBuilder()
    .setName('settings')
    .setDescription('Manage the timezone, language and scheduled events')
    .setDescriptionLocalizations({
      fr: 'Gérer le fuseau horaire, la langue et les événements programmés',
    })
    .setContexts(InteractionContextType.Guild),

  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Show the bot\'s WebSocket latency and status')
    .setDescriptionLocalizations({
      fr: 'Afficher la latence WebSocket et l\'état du bot',
    }),

  new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show commands, event types and timezone examples')
    .setDescriptionLocalizations({
      fr: "Afficher les commandes, les types d'événements et des exemples de fuseaux horaires",
    }),

  new SlashCommandBuilder()
    .setName('about')
    .setDescription('Show bot information, links, invite link and uptime')
    .setDescriptionLocalizations({
      fr: 'Afficher les informations du bot, les liens, l\'invitation et l\'heure de démarrage',
    }),
].map((cmd) => cmd.toJSON());
