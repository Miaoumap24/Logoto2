import type { EventType, SupportedLocale } from '../types.js';

export const SUPPORTED_LOCALES: readonly SupportedLocale[] = ['fr', 'en'] as const;

export const COMMON_TIMEZONES: readonly string[] = [
  'Europe/Paris',
  'Europe/London',
  'Europe/Berlin',
  'America/New_York',
  'America/Toronto',
  'America/Chicago',
  'America/Los_Angeles',
  'Asia/Tokyo',
  'Australia/Sydney',
  'UTC',
] as const;

export function normalizeLocale(input?: string | null): SupportedLocale {
  if (!input) return 'en';
  const normalized = input.trim().toLowerCase();
  if (normalized === 'fr' || normalized.startsWith('fr-') || normalized.startsWith('fr_')) {
    return 'fr';
  }
  if (normalized === 'en' || normalized.startsWith('en-') || normalized.startsWith('en_')) {
    return 'en';
  }
  return 'en';
}

const EVENT_TYPE_LABELS: Record<SupportedLocale, Record<EventType, string>> = {
  fr: {
    l: 'Logo (icône)',
    n: 'Nom du serveur',
    b: 'Bannière',
    i: "Image d'invitation (splash)",
  },
  en: {
    l: 'Logo (icon)',
    n: 'Server name',
    b: 'Banner',
    i: 'Invite splash image',
  },
};

const MONTH_NAMES: Record<SupportedLocale, readonly string[]> = {
  fr: [
    'Janvier',
    'Février',
    'Mars',
    'Avril',
    'Mai',
    'Juin',
    'Juillet',
    'Août',
    'Septembre',
    'Octobre',
    'Novembre',
    'Décembre',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
};

export function getEventTypeLabel(locale: SupportedLocale, type: EventType): string {
  return EVENT_TYPE_LABELS[locale][type];
}

export function getMonthName(locale: SupportedLocale, month: number): string {
  return MONTH_NAMES[locale][month - 1] ?? String(month);
}

const MESSAGES = {
  fr: {
    noPermission: "Cette commande est réservée au propriétaire du serveur et aux membres disposant de la permission **Administrateur** ou **Gérer le serveur**.",
    botMissingPermsTitle: "Permissions du bot manquantes",
    botMissingPermsDesc: "Il manque des permissions à Logoto pour fonctionner sur ce serveur.\n\n**Permissions manquantes :**\n{missing}\n\nAccordez-les au rôle du bot (ou dans {channel}), puis réessayez.",
    botMissingMember: "Impossible de vérifier les permissions du bot sur ce serveur. Réessayez.",
    permManageGuild: "Gérer le serveur (`ManageGuild`)",
    permManageChannels: "Gérer les salons (`ManageChannels`)",
    permViewChannel: "Voir les salons (`ViewChannel`)",
    permSendMessages: "Envoyer des messages (`SendMessages`)",
    permEmbedLinks: "Intégrer des liens (`EmbedLinks`)",
    permScopeServer: "Serveur",
    sessionExpired: "Cette session a expiré ou n'est plus valide. Relancez la commande.",
    unexpectedError: "Une erreur est survenue lors du traitement de cette interaction.",
    back: "Retour",
    cancel: "Annuler",
    confirm: "Confirmer",

    setupStep1Title: "Configuration de Logoto · Étape 1/2 : Langue",
    setupStep1Desc: "Choisissez la langue des messages, embeds et journaux de Logoto sur ce serveur.",
    setupLangPlaceholder: "Choisir une langue",
    setupStep2Title: "Configuration de Logoto · Étape 2/2 : Fuseau horaire",
    setupStep2Desc: "Langue choisie : **{lang}**.\nSélectionnez un fuseau IANA dans la liste (recommandé, car il gère l'heure d'été) ou saisissez un fuseau **IANA** ou un décalage fixe **UTC±** (par exemple `Europe/Paris` ou `UTC+1`).",
    setupTzPlaceholder: "Choisir un fuseau IANA",
    setupCustomTzBtn: "Saisir un fuseau ou UTC±",
    setupTzModalTitle: "Fuseau horaire personnalisé",
    setupTzModalLabel: "Fuseau IANA (recommandé) ou décalage UTC±",
    invalidTimezone: "Le fuseau horaire `{tz}` n'est pas valide. Utilisez un identifiant IANA (`Europe/Paris`, `America/Montreal`, `UTC`) ou un décalage UTC± (`UTC+1`, `UTC-5`, `+2`, `+5:30`).",
    setupCompleteTitle: "Configuration terminée",
    setupCompleteDesc: "Logoto est configuré sur ce serveur.\n\n**Langue** : `{lang}`\n**Fuseau horaire** : `{tz}`\n**Heure locale** : `{localTime}`\n**Salon de configuration** : {channel}{announcementNote}\n\nUtilisez `/settings` pour ajouter et gérer vos événements.",
    setupAnnouncementFollowed: "\n**Annonces** : le salon d'annonces est suivi dans {channel}",
    pinnedSummaryTitle: "Configuration de Logoto",
    pinnedSummaryDesc:
      "La configuration de Logoto est enregistrée dans le sujet de ce salon (`tz=...;lang=...`). Les journaux d'exécution y sont aussi publiés.\n\n" +
      "⚠️ **À ne pas faire :**\n" +
      "• Renommer ou supprimer la catégorie `Logoto` ou le salon `log-logoto`.\n\n" +
      "Pour modifier le fuseau horaire, la langue ou les événements, utilisez `/settings`.",
    pinnedSummaryFooter: "Configuration actuelle : {topic}",

    settingsTitle: "Paramètres Logoto · {guild}",
    settingsDesc:
      "**Fuseau horaire** : `{tz}`\n" +
      "**Langue** : `{lang}`\n" +
      "**Date et heure locales** : `{localTime}`\n" +
      "**Rôle de restauration** : {restoreStatus}",
    settingsRestoreStatusOn: "Activé ({role})",
    settingsRestoreStatusOff: "Désactivé",
    settingsEventsField: "Événements programmés ({count})",
    settingsNoEvents: "Aucun événement programmé. Cliquez sur **Créer un événement** pour en ajouter un.",
    settingsBtnTimezone: "Fuseau horaire",
    settingsBtnLanguage: "Langue",
    settingsBtnCreateEvent: "Créer un événement",
    settingsBtnManageEvent: "Modifier / Supprimer",
    settingsBtnExport: "Exporter",
    settingsBtnImport: "Importer",
    settingsBtnRestore: "Logoto Restore",
    settingsNotConfigured: "Logoto n'est pas configuré sur ce serveur, ou le salon `log-logoto` est introuvable. Lancez `/setup` ou utilisez les boutons ci-dessous.",
    settingsTzTitle: "Modifier le fuseau horaire",
    settingsTzDesc: "Fuseau actuel : `{tz}`\nChoisissez un fuseau IANA dans la liste (gère l'heure d'été) ou saisissez un fuseau **IANA** ou un décalage fixe **UTC±** (par exemple `Europe/Paris` ou `UTC+1`).",
    settingsLangTitle: "Modifier la langue",
    settingsLangDesc: "Langue actuelle : `{lang}`\nChoisissez la nouvelle langue du serveur.",
    settingsRestoreTitle: "Rôle de restauration · Logoto Restore",
    settingsRestoreDesc:
      "Le rôle `Logoto Restore` ne donne **aucune permission** sur le serveur. Une fois activé, Logoto se l'attribue et lui donne **les mêmes permissions que le bot** sur la catégorie `Logoto`, sur `#log-logoto` et sur les salons d'événements.\n\n" +
      "Ainsi, si le bot est retiré puis réinvité, il **retrouve automatiquement ses salons de configuration**.\n\n" +
      "**Statut** : {status}",
    settingsRestoreEnableBtn: "Activer Logoto Restore",
    settingsRestoreDisableBtn: "Désactiver et supprimer le rôle",
    settingsRestoreSyncBtn: "Synchroniser les salons",
    settingsRestoreRecoverBtn: "Attribuer Logoto Restore au bot",
    settingsRestoreEnabledMsg: "Le rôle {role} est activé et appliqué à **{count}** salon(s) Logoto.",
    settingsRestoreDisabledMsg: "Le rôle `Logoto Restore` a été désactivé et supprimé du serveur.",
    settingsRestoreSyncedMsg: "Les permissions de {role} ont été synchronisées sur **{count}** salon(s) Logoto.",
    restoreMissingManageRoles: "Logoto n'a pas la permission **Gérer les rôles** (`ManageRoles`), nécessaire pour créer et gérer le rôle `Logoto Restore`.",
    restoreRoleHierarchyError: "Le rôle `Logoto Restore` est placé au-dessus du rôle le plus élevé de Logoto. Dans les paramètres du serveur, placez le rôle du bot au-dessus.",
    restoreMissingMember: "Impossible de récupérer le profil du bot sur ce serveur.",
    restoreRecoverPartialMsg: "Le rôle {role} a été attribué au bot (**{count}** salon(s) synchronisé(s)), mais il manque encore des permissions. Si `Logoto Restore` n'était pas activé avant le retrait du bot, donnez directement au rôle du bot l'accès à la catégorie `Logoto` dans Discord.",

    createEventTitle: "Créer un événement programmé",
    createEventDesc:
      "Choisissez le **type** et le **mois**, indiquez le **jour** (1 à 31), puis saisissez la valeur.\n\n" +
      "**Type** : {type}\n" +
      "**Date** : {date}\n" +
      "**Salon** : `{channelName}`",
    createEventSelectType: "1. Type de modification",
    createEventSelectMonth: "2. Mois (1-12)",
    createEventDayBtn: "Choisir le jour (1-31)",
    dayModalTitle: "Choisir le jour",
    dayModalLabel: "Jour du mois (entier de 1 à 31)",
    invalidDay: "Jour invalide (`{day}`). Saisissez un entier entre **1** et **31**.",
    invalidDayForMonth: "Le jour `{day}` n'existe pas en **{month}** (maximum : `{maxDay}`).",
    boostWarningBanner: "⚠️ **Boost requis** : ce serveur est au niveau **{tier}**. La **bannière** nécessite le **niveau de boost 2** pour s'appliquer. Vous pouvez quand même enregistrer l'événement.",
    boostWarningSplash: "⚠️ **Boost requis** : ce serveur est au niveau **{tier}**. Le **fond d'invitation** nécessite le **niveau de boost 1** pour s'appliquer. Vous pouvez quand même enregistrer l'événement.",
    createEventEnterValueBtn: "Saisir la valeur",
    createEventUploadImgBtn: "Envoyer une image",
    createEventPasteUrlBtn: "Coller un lien",
    createEventMissingFields: "Choisissez un type, un mois et un jour avant de saisir la valeur.",
    eventValueModalTitle: "Valeur de l'événement ({channelName})",
    eventValueModalNameLabel: "Nouveau nom du serveur (2 à 100 caractères)",
    eventValueModalUrlLabel: "Lien HTTPS direct vers l'image",
    invalidServerName: "Le nom du serveur doit contenir entre 2 et 100 caractères.",
    invalidImageUrl: "Le lien doit commencer par `https://` et pointer vers une adresse publique valide.",
    eventSavedTitle: "Événement enregistré",
    eventSavedCreated: "Le salon {channel} (`{channelName}`) a été créé avec la valeur :\n`{value}`",
    eventSavedUpdated: "Le salon {channel} (`{channelName}`) a été mis à jour avec la valeur :\n`{value}`",
    eventSavedDeferredNote: "⏳ Pour respecter les limites de Discord, ce changement sera synchronisé {when}.",
    imgUploadPromptTitle: "Envoyer une image · {channelName}",
    imgUploadPromptDesc:
      "Envoyez votre image (`PNG`, `JPG`, `GIF` ou `WEBP`, **{maxMb} Mo** maximum) en pièce jointe dans ce salon, dans les **2 minutes** qui suivent.\n\n" +
      "Votre message sera supprimé une fois l'image reçue.",
    imgUploadNoChannel: "Impossible d'attendre une image dans ce salon.",
    imgUploadProcessing: "Vérification et hébergement de l'image en cours…",
    imgUploadTimeout: "Délai dépassé : aucune image reçue.",
    imgUploadCancelled: "Envoi de l'image annulé.",
    imgUploadTooLarge: "Image trop volumineuse ({maxMb} Mo maximum).",
    imgUploadInvalidFormat: "Format non pris en charge. Envoyez une image PNG, JPG, GIF ou WEBP.",
    imgUploadModerationUnavailable: "La modération automatique est indisponible pour les hébergeurs tiers, et `#log-logoto` n'est pas accessible.",
    imgUploadFailed: "L'image n'a pas pu être hébergée. Réessayez plus tard ou collez un lien HTTPS.",
    imgUploadSavedCreated: "Le salon {channel} (`{channelName}`) a été créé. Votre image est hébergée sur **{host}**.",
    imgUploadSavedUpdated: "Le salon {channel} (`{channelName}`) a été mis à jour. Votre image est hébergée sur **{host}**.",

    exportTitle: "Export Logoto",
    exportDesc: "Fichier d'export de `{count}` salon(s), au format `nom_du_salon:sujet_du_salon`. Date de création : `{createdAt}`.",
    importPromptTitle: "Importer une configuration",
    importPromptDesc:
      "Envoyez votre fichier d'export (`.txt`) en pièce jointe dans ce salon, dans les **2 minutes** qui suivent.\n\n" +
      "Format attendu : une ligne par salon, sous la forme `nom_du_salon:sujet_du_salon`.\n" +
      "Les salons de même nom sont fusionnés et prennent le sujet indiqué dans le fichier.",
    importNoChannel: "Impossible d'attendre un fichier dans ce salon.",
    importTimeout: "Délai dépassé : aucun fichier reçu.",
    importCancelled: "Importation annulée.",
    importInvalidFile: "Le fichier est invalide, vide ou trop volumineux (512 Ko maximum).",
    importResultTitle: "Importation terminée",
    importResultDesc:
      "**Salons créés** : `{created}`\n" +
      "**Salons fusionnés ou mis à jour** : `{updated}`\n" +
      "**Déjà à jour (ignorés)** : `{unchanged}`\n" +
      "**En attente (limites Discord)** : `{deferred}`\n" +
      "**Configuration de `log-logoto` mise à jour** : `{configUpdated}`\n" +
      "**Lignes ignorées ou invalides** : `{skipped}`",

    manageSelectTitle: "Modifier ou supprimer un événement",
    manageSelectDesc: "Choisissez un événement dans la liste.",
    manageSelectPlaceholder: "Choisir un événement",
    managePrevPage: "Page précédente",
    manageNextPage: "Page suivante",
    manageDetailTitle: "Événement : {channelName}",
    manageDetailDesc:
      "**Salon** : {channel}\n" +
      "**Type** : {type}\n" +
      "**Date** : {date}\n" +
      "**Valeur** : `{value}`",
    manageBtnEditValue: "Modifier la valeur",
    manageBtnUploadImage: "Envoyer une image",
    manageBtnEditUrl: "Modifier le lien",
    manageBtnEditDateType: "Modifier la date ou le type",
    manageBtnDelete: "Supprimer",
    editDateTypeTitle: "Modifier la date ou le type · {channelName}",
    editDateTypeDesc:
      "Ajustez les sélecteurs, puis confirmez le renommage.\n\n" +
      "**Nouveau type** : {type}\n" +
      "**Nouvelle date** : {date}\n" +
      "**Nouveau nom** : `{newName}`",
    editDateTypeConflict: "Un événement `{newName}` existe déjà. Supprimez-le ou choisissez une autre combinaison.",
    editDateTypeSaved: "L'événement a été renommé : {channel} (`{newName}`).",
    deleteConfirmTitle: "Confirmer la suppression",
    deleteConfirmDesc: "Supprimer l'événement `{channelName}` ({channel}) ? Cette action est irréversible.",
    deleteDoneTitle: "Événement supprimé",
    deleteDoneDesc: "L'événement `{channelName}` a été supprimé.",

    pingTitle: "Pong !",
    pingDesc: "Statut : **En ligne**\nLatence WebSocket : **{ping} ms**",
    helpTitle: "Aide de Logoto",
    helpDesc: "Logoto modifie l'identité visuelle de votre serveur Discord à des dates programmées, sans base de données externe.",
    helpCommandsTitle: "Commandes",
    helpCommandsValue:
      "• `/setup` : configuration initiale (langue, fuseau horaire, salons)\n" +
      "• `/settings` : fuseau horaire, langue et événements programmés\n" +
      "• `/ping` : latence et état du bot\n" +
      "• `/help` : afficher cette aide\n" +
      "• `/about` : informations, liens et heure de démarrage",
    helpTypesTitle: "Types d'événements ({type}-{jour}-{mois})",
    helpTypesValue:
      "• `l` : **logo** du serveur (`https://...`)\n" +
      "• `n` : **nom** du serveur (texte)\n" +
      "• `b` : **bannière** (`https://...`, niveau de boost requis)\n" +
      "• `i` : **fond d'invitation** (`https://...`, niveau de boost requis)\n\n" +
      "Exemple : `l-25-12` change le logo le 25 décembre.",
    helpTzTitle: "Fuseaux horaires (IANA et UTC±)",
    helpTzValue: "Exemples : `Europe/Paris`, `Europe/Brussels`, `America/Toronto`, `UTC`, `UTC+1`, `UTC-5`, `+2`, `+5:30`.",
    aboutTitle: "À propos de Logoto",
    aboutDesc: "Logoto modifie le logo, le nom, la bannière et le fond d'invitation de votre serveur selon un calendrier enregistré dans vos salons Discord.",
    aboutUptimeField: "Démarré",
    aboutLinksField: "Liens",
    aboutInviteLabel: "Inviter le bot",
    aboutWebsiteLabel: "Site web",
    aboutDashboardLabel: "Dashboard",
    aboutDocsLabel: "Documentation",
    aboutSupportLabel: "Serveur de support",
    aboutTermsLabel: "Conditions d'utilisation",
    aboutPrivacyLabel: "Politique de confidentialité",

    logTriggerTitle: "Changement programmé : `{channelName}`",
    logTriggerDesc: "Application du changement **{type}** prévu le `{date}` ({dateKey}, fuseau `{tz}`).",
    logSuccessTitle: "Changement appliqué : `{channelName}`",
    logSuccessDesc: "Le serveur a été mis à jour (`{value}`).",
    logAppliedTitle: "Changements appliqués",
    logAppliedTypeName: "Nom",
    logAppliedTypeLogo: "Logo",
    logAppliedTypeBanner: "Bannière",
    logAppliedTypeSplash: "Fond d'invitation",
    logQueuedTitle: "Changements mis en attente",
    logQueuedDesc: "Pour respecter les limites de Discord, les changements suivants seront appliqués {when} :\n{items}",
    logErrorTitle: "Échec du changement : `{channelName}`",
    logErrorDesc: "Impossible d'appliquer `{type}` (`{value}`) :\n```{error}```",
    logErrorBoostHint: "Vérifiez que le serveur a le niveau de boost requis, que le bot a la permission `Gérer le serveur` et que le lien de l'image est accessible.",
    welcomeTitle: "Merci d'avoir ajouté Logoto",
    welcomeDesc:
      "Logoto programme des changements de **logo**, de **nom**, de **bannière** et de **fond d'invitation**, appliqués à minuit dans votre fuseau horaire.\n\n" +
      "Le propriétaire ou un administrateur du serveur peut lancer **`/setup`** pour commencer la configuration.",
    welcomeDashboardLine: "La configuration est aussi possible depuis le **[Dashboard Logoto]({url})**.",
    welcomeDashboardBtn: "Ouvrir le Dashboard",
    logRestoredTitle: "Accès restauré par Logoto Restore",
    logRestoredDesc: "Logoto a retrouvé l'accès à ses salons de configuration grâce au rôle `{roleName}` (**{count}** salon(s) synchronisé(s)).",
  },
  en: {
    noPermission: "This command is restricted to the server owner and members with the **Administrator** or **Manage Server** permission.",
    botMissingPermsTitle: "Missing bot permissions",
    botMissingPermsDesc: "Logoto is missing permissions required to run on this server.\n\n**Missing permissions:**\n{missing}\n\nGrant them to the bot's role (or in {channel}), then try again.",
    botMissingMember: "Unable to verify the bot's permissions on this server. Try again.",
    permManageGuild: "Manage Server (`ManageGuild`)",
    permManageChannels: "Manage Channels (`ManageChannels`)",
    permViewChannel: "View Channels (`ViewChannel`)",
    permSendMessages: "Send Messages (`SendMessages`)",
    permEmbedLinks: "Embed Links (`EmbedLinks`)",
    permScopeServer: "Server",
    sessionExpired: "This session has expired or is no longer valid. Run the command again.",
    unexpectedError: "An error occurred while processing this interaction.",
    back: "Back",
    cancel: "Cancel",
    confirm: "Confirm",

    setupStep1Title: "Logoto setup · Step 1/2: Language",
    setupStep1Desc: "Choose the language Logoto uses for messages, embeds and logs on this server.",
    setupLangPlaceholder: "Select a language",
    setupStep2Title: "Logoto setup · Step 2/2: Timezone",
    setupStep2Desc: "Selected language: **{lang}**.\nPick an IANA timezone from the list (recommended, as it handles daylight saving time) or enter an **IANA** timezone or a fixed **UTC±** offset (for example `Europe/Paris` or `UTC+1`).",
    setupTzPlaceholder: "Select an IANA timezone",
    setupCustomTzBtn: "Enter a timezone or UTC±",
    setupTzModalTitle: "Custom timezone",
    setupTzModalLabel: "IANA timezone (recommended) or UTC± offset",
    invalidTimezone: "The timezone `{tz}` is not valid. Use an IANA identifier (`Europe/Paris`, `America/New_York`, `UTC`) or a UTC± offset (`UTC+1`, `UTC-5`, `+2`, `+5:30`).",
    setupCompleteTitle: "Setup complete",
    setupCompleteDesc: "Logoto is configured on this server.\n\n**Language**: `{lang}`\n**Timezone**: `{tz}`\n**Local time**: `{localTime}`\n**Configuration channel**: {channel}{announcementNote}\n\nUse `/settings` to add and manage events.",
    setupAnnouncementFollowed: "\n**Announcements**: the announcements channel is followed in {channel}",
    pinnedSummaryTitle: "Logoto configuration",
    pinnedSummaryDesc:
      "Logoto's configuration is stored in this channel's topic (`tz=...;lang=...`). Execution logs are also posted here.\n\n" +
      "⚠️ **Do not:**\n" +
      "• Rename or delete the `Logoto` category or the `log-logoto` channel.\n\n" +
      "To change the timezone, language or events, use `/settings`.",
    pinnedSummaryFooter: "Current configuration: {topic}",

    settingsTitle: "Logoto settings · {guild}",
    settingsDesc:
      "**Timezone**: `{tz}`\n" +
      "**Language**: `{lang}`\n" +
      "**Local date and time**: `{localTime}`\n" +
      "**Restore role**: {restoreStatus}",
    settingsRestoreStatusOn: "Enabled ({role})",
    settingsRestoreStatusOff: "Disabled",
    settingsEventsField: "Scheduled events ({count})",
    settingsNoEvents: "No scheduled events. Click **Create event** to add one.",
    settingsBtnTimezone: "Timezone",
    settingsBtnLanguage: "Language",
    settingsBtnCreateEvent: "Create event",
    settingsBtnManageEvent: "Edit / Delete",
    settingsBtnExport: "Export",
    settingsBtnImport: "Import",
    settingsBtnRestore: "Logoto Restore",
    settingsNotConfigured: "Logoto is not set up on this server, or the `log-logoto` channel is missing. Run `/setup` or use the buttons below.",
    settingsTzTitle: "Change timezone",
    settingsTzDesc: "Current timezone: `{tz}`\nPick an IANA timezone from the list (handles daylight saving time) or enter an **IANA** timezone or a fixed **UTC±** offset (for example `Europe/Paris` or `UTC+1`).",
    settingsLangTitle: "Change language",
    settingsLangDesc: "Current language: `{lang}`\nSelect the new server language.",
    settingsRestoreTitle: "Restore role · Logoto Restore",
    settingsRestoreDesc:
      "The `Logoto Restore` role grants **no permissions** on the server. Once enabled, Logoto assigns it to itself and gives it **the same permissions as the bot** on the `Logoto` category, on `#log-logoto` and on the event channels.\n\n" +
      "If the bot is removed and re-invited, it then **recovers its configuration channels automatically**.\n\n" +
      "**Status**: {status}",
    settingsRestoreEnableBtn: "Enable Logoto Restore",
    settingsRestoreDisableBtn: "Disable and delete role",
    settingsRestoreSyncBtn: "Sync channels",
    settingsRestoreRecoverBtn: "Assign Logoto Restore to the bot",
    settingsRestoreEnabledMsg: "The {role} role is enabled and applied to **{count}** Logoto channel(s).",
    settingsRestoreDisabledMsg: "The `Logoto Restore` role has been disabled and deleted from the server.",
    settingsRestoreSyncedMsg: "Permissions for {role} have been synced to **{count}** Logoto channel(s).",
    restoreMissingManageRoles: "Logoto does not have the **Manage Roles** (`ManageRoles`) permission, which is required to create and manage the `Logoto Restore` role.",
    restoreRoleHierarchyError: "The `Logoto Restore` role is positioned above Logoto's highest role. In the server settings, move the bot's role above it.",
    restoreMissingMember: "Unable to fetch the bot's member profile on this server.",
    restoreRecoverPartialMsg: "The {role} role was assigned to the bot (**{count}** channel(s) synced), but some permissions are still missing. If `Logoto Restore` was not enabled before the bot was removed, give the bot's role access to the `Logoto` category directly in Discord.",

    createEventTitle: "Create a scheduled event",
    createEventDesc:
      "Choose the **type** and **month**, enter the **day** (1 to 31), then enter the value.\n\n" +
      "**Type**: {type}\n" +
      "**Date**: {date}\n" +
      "**Channel**: `{channelName}`",
    createEventSelectType: "1. Change type",
    createEventSelectMonth: "2. Month (1-12)",
    createEventDayBtn: "Choose day (1-31)",
    dayModalTitle: "Choose day",
    dayModalLabel: "Day of the month (integer from 1 to 31)",
    invalidDay: "Invalid day (`{day}`). Enter an integer between **1** and **31**.",
    invalidDayForMonth: "Day `{day}` does not exist in **{month}** (maximum: `{maxDay}`).",
    boostWarningBanner: "⚠️ **Boost required**: this server is at Boost level **{tier}**. A **banner** requires **Boost level 2** to apply. You can still save the event.",
    boostWarningSplash: "⚠️ **Boost required**: this server is at Boost level **{tier}**. An **invite splash** requires **Boost level 1** to apply. You can still save the event.",
    createEventEnterValueBtn: "Enter value",
    createEventUploadImgBtn: "Upload image",
    createEventPasteUrlBtn: "Paste link",
    createEventMissingFields: "Choose a type, a month and a day before entering the value.",
    eventValueModalTitle: "Event value ({channelName})",
    eventValueModalNameLabel: "New server name (2 to 100 characters)",
    eventValueModalUrlLabel: "Direct HTTPS link to the image",
    invalidServerName: "The server name must be between 2 and 100 characters.",
    invalidImageUrl: "The link must start with `https://` and point to a valid public address.",
    eventSavedTitle: "Event saved",
    eventSavedCreated: "Channel {channel} (`{channelName}`) was created with the value:\n`{value}`",
    eventSavedUpdated: "Channel {channel} (`{channelName}`) was updated with the value:\n`{value}`",
    eventSavedDeferredNote: "⏳ To stay within Discord's rate limits, this change will be synced {when}.",
    imgUploadPromptTitle: "Upload an image · {channelName}",
    imgUploadPromptDesc:
      "Send your image (`PNG`, `JPG`, `GIF` or `WEBP`, up to **{maxMb} MB**) as an attachment in this channel within the next **2 minutes**.\n\n" +
      "Your message will be deleted once the image is received.",
    imgUploadNoChannel: "Unable to wait for an image in this channel.",
    imgUploadProcessing: "Checking and hosting the image…",
    imgUploadTimeout: "Timed out: no image received.",
    imgUploadCancelled: "Image upload cancelled.",
    imgUploadTooLarge: "Image too large ({maxMb} MB maximum).",
    imgUploadInvalidFormat: "Unsupported format. Send a PNG, JPG, GIF or WEBP image.",
    imgUploadModerationUnavailable: "Automatic moderation is unavailable for third-party hosts, and `#log-logoto` is not accessible.",
    imgUploadFailed: "The image could not be hosted. Try again later or paste an HTTPS link.",
    imgUploadSavedCreated: "Channel {channel} (`{channelName}`) was created. Your image is hosted on **{host}**.",
    imgUploadSavedUpdated: "Channel {channel} (`{channelName}`) was updated. Your image is hosted on **{host}**.",

    exportTitle: "Logoto export",
    exportDesc: "Export file for `{count}` channel(s), in the format `channel_name:channel_topic`. Created on `{createdAt}`.",
    importPromptTitle: "Import a configuration",
    importPromptDesc:
      "Send your export file (`.txt`) as an attachment in this channel within the next **2 minutes**.\n\n" +
      "Expected format: one line per channel, as `channel_name:channel_topic`.\n" +
      "Channels with the same name are merged and take the topic from the file.",
    importNoChannel: "Unable to wait for a file in this channel.",
    importTimeout: "Timed out: no file received.",
    importCancelled: "Import cancelled.",
    importInvalidFile: "The file is invalid, empty or too large (512 KB maximum).",
    importResultTitle: "Import complete",
    importResultDesc:
      "**Channels created**: `{created}`\n" +
      "**Channels merged or updated**: `{updated}`\n" +
      "**Already up to date (skipped)**: `{unchanged}`\n" +
      "**Pending (Discord rate limits)**: `{deferred}`\n" +
      "**`log-logoto` configuration updated**: `{configUpdated}`\n" +
      "**Skipped or invalid lines**: `{skipped}`",

    manageSelectTitle: "Edit or delete an event",
    manageSelectDesc: "Choose an event from the list.",
    manageSelectPlaceholder: "Select an event",
    managePrevPage: "Previous page",
    manageNextPage: "Next page",
    manageDetailTitle: "Event: {channelName}",
    manageDetailDesc:
      "**Channel**: {channel}\n" +
      "**Type**: {type}\n" +
      "**Date**: {date}\n" +
      "**Value**: `{value}`",
    manageBtnEditValue: "Edit value",
    manageBtnUploadImage: "Upload image",
    manageBtnEditUrl: "Edit link",
    manageBtnEditDateType: "Edit date or type",
    manageBtnDelete: "Delete",
    editDateTypeTitle: "Edit date or type · {channelName}",
    editDateTypeDesc:
      "Adjust the selectors, then confirm the rename.\n\n" +
      "**New type**: {type}\n" +
      "**New date**: {date}\n" +
      "**New name**: `{newName}`",
    editDateTypeConflict: "An event named `{newName}` already exists. Delete it or choose another combination.",
    editDateTypeSaved: "The event was renamed: {channel} (`{newName}`).",
    deleteConfirmTitle: "Confirm deletion",
    deleteConfirmDesc: "Delete the event `{channelName}` ({channel})? This cannot be undone.",
    deleteDoneTitle: "Event deleted",
    deleteDoneDesc: "The event `{channelName}` has been deleted.",

    pingTitle: "Pong!",
    pingDesc: "Status: **Online**\nWebSocket latency: **{ping} ms**",
    helpTitle: "Logoto help",
    helpDesc: "Logoto changes your Discord server's visual identity on scheduled dates, without an external database.",
    helpCommandsTitle: "Commands",
    helpCommandsValue:
      "• `/setup`: initial setup (language, timezone, channels)\n" +
      "• `/settings`: timezone, language and scheduled events\n" +
      "• `/ping`: bot latency and status\n" +
      "• `/help`: show this help\n" +
      "• `/about`: information, links and start time",
    helpTypesTitle: "Event types ({type}-{day}-{month})",
    helpTypesValue:
      "• `l`: server **icon** (`https://...`)\n" +
      "• `n`: server **name** (text)\n" +
      "• `b`: server **banner** (`https://...`, boost level required)\n" +
      "• `i`: **invite splash** (`https://...`, boost level required)\n\n" +
      "Example: `l-25-12` changes the server icon on December 25.",
    helpTzTitle: "Timezones (IANA and UTC±)",
    helpTzValue: "Examples: `Europe/Paris`, `Europe/London`, `America/New_York`, `UTC`, `UTC+1`, `UTC-5`, `+2`, `+5:30`.",
    aboutTitle: "About Logoto",
    aboutDesc: "Logoto changes your server's icon, name, banner and invite splash according to a schedule stored in your Discord channels.",
    aboutUptimeField: "Started",
    aboutLinksField: "Links",
    aboutInviteLabel: "Invite the bot",
    aboutWebsiteLabel: "Website",
    aboutDashboardLabel: "Dashboard",
    aboutDocsLabel: "Documentation",
    aboutSupportLabel: "Support server",
    aboutTermsLabel: "Terms of Service",
    aboutPrivacyLabel: "Privacy Policy",

    logTriggerTitle: "Scheduled change: `{channelName}`",
    logTriggerDesc: "Applying the **{type}** change scheduled for `{date}` ({dateKey}, timezone `{tz}`).",
    logSuccessTitle: "Change applied: `{channelName}`",
    logSuccessDesc: "The server was updated (`{value}`).",
    logAppliedTitle: "Changes applied",
    logAppliedTypeName: "Name",
    logAppliedTypeLogo: "Icon",
    logAppliedTypeBanner: "Banner",
    logAppliedTypeSplash: "Invite splash",
    logQueuedTitle: "Changes queued",
    logQueuedDesc: "To stay within Discord's rate limits, the following changes will be applied {when}:\n{items}",
    logErrorTitle: "Change failed: `{channelName}`",
    logErrorDesc: "Could not apply `{type}` (`{value}`):\n```{error}```",
    logErrorBoostHint: "Check that the server has the required boost level, that the bot has the `Manage Server` permission and that the image link is accessible.",
    welcomeTitle: "Thanks for adding Logoto",
    welcomeDesc:
      "Logoto schedules changes to your server's **icon**, **name**, **banner** and **invite splash**, applied at midnight in your timezone.\n\n" +
      "The server owner or an administrator can run **`/setup`** to get started.",
    welcomeDashboardLine: "You can also configure everything from the **[Logoto Dashboard]({url})**.",
    welcomeDashboardBtn: "Open Dashboard",
    logRestoredTitle: "Access restored by Logoto Restore",
    logRestoredDesc: "Logoto recovered access to its configuration channels using the `{roleName}` role (**{count}** channel(s) synced).",
  },
} as const;

export type TranslationKey = keyof typeof MESSAGES.fr;

export function t(
  locale: SupportedLocale,
  key: TranslationKey,
  params?: Record<string, string | number>
): string {
  const dict = MESSAGES[locale] ?? MESSAGES.en;
  let text: string = dict[key] ?? MESSAGES.en[key];
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}
