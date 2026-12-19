import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { EXTERNAL_LINKS, UI_COPY } from '../translations';
import type { DocSectionId, EventCategory, WebLocale } from '../types';

interface DocsViewProps {
  locale: WebLocale;
  activeSection: DocSectionId;
  onSelectSection: (section: DocSectionId) => void;
  onLocaleChange: (locale: WebLocale) => void;
}

export function DocsView({
  locale,
  activeSection,
  onSelectSection,
}: DocsViewProps) {
  const [selectedEvent, setSelectedEvent] = useState<EventCategory>('l');
  const [imageHostTab, setImageHostTab] = useState<'github' | 'imgbb'>('github');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const sidebarItems = UI_COPY[locale].docs.sidebar;
  const isFr = locale === 'fr';

  const handleCopy = (text: string) => {
    void navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedCmd(text);
        window.setTimeout(() => setCopiedCmd(null), 1600);
      })
      .catch(() => {});
  };

  return (
    <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-12 flex-1 animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12">
        <aside className="md:w-60 shrink-0">
          <div className="md:sticky md:top-24">
            <nav
              aria-label={isFr ? 'Sections de documentation' : 'Documentation sections'}
              className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0"
            >
              {sidebarItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectSection(item.id)}
                    className={`min-h-[44px] text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                      active
                        ? 'text-[#F2F3F5] bg-[#2b2d31] border-[#8c935d]/60'
                        : 'text-[#b9bbbe] hover:text-[#F2F3F5] hover:bg-white/[0.04] border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="hidden md:block w-px bg-white/[0.08] shrink-0" aria-hidden="true" />

        <main className="flex-1 min-w-0 w-full md:max-w-4xl space-y-6 pb-8">
          {activeSection === 'setup' && (
            <section className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                  {isFr ? 'Configuration' : 'Setup'}
                </h1>
                <p className="text-base text-[#b9bbbe] leading-relaxed">
                  {isFr
                    ? "Logoto modifie automatiquement le logo, le nom, la bannière et le fond d'invitation de votre serveur Discord. Aucune base de données externe n'est nécessaire."
                    : "Logoto automatically changes your Discord server's icon, name, banner and invite splash. No external database is required."}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h2 className="font-display text-xl font-bold text-[#a3ab72] pb-2 border-b border-white/[0.08]">
                  {isFr ? 'Premiers pas' : 'Getting started'}
                </h2>
                <p className="text-[15px] sm:text-base text-[#b9bbbe]">
                  {isFr
                    ? 'Lancez la commande de configuration sur votre serveur :'
                    : 'Run the setup command on your server:'}
                </p>
                <div className="rounded-xl bg-[#2b2d31] border border-white/[0.08] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <code className="inline-block bg-[#1e1f22] border border-white/10 px-2.5 py-1 rounded text-sm font-mono text-[#a3ab72] font-semibold">
                      /setup
                    </code>
                    <p className="text-sm sm:text-[15px] text-[#F2F3F5]/90 leading-relaxed">
                      {isFr
                        ? 'Crée la catégorie privée Logoto et le salon #log-logoto, puis enregistre la langue et le fuseau horaire.'
                        : 'Creates the private Logoto category and the #log-logoto channel, then saves the language and timezone.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('/setup')}
                    className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg bg-[#1e1f22] hover:bg-[#313338] border border-white/10 text-xs font-semibold text-[#F2F3F5] cursor-pointer shrink-0 self-start sm:self-center"
                  >
                    {copiedCmd === '/setup' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#43b581]" />
                        <span>{isFr ? 'Copié' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#b9bbbe]" />
                        <span>{isFr ? 'Copier' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#2b2d31] border border-[#8c935d]/40 p-5 sm:p-6 space-y-3 text-[15px] text-[#F2F3F5]/90 leading-relaxed">
                <p className="font-semibold text-[#a3ab72]">
                  {isFr ? 'Important : ne supprimez pas #log-logoto' : 'Important: keep #log-logoto'}
                </p>
                <p className="text-[#b9bbbe]">
                  {isFr
                    ? 'Le salon log-logoto doit rester sur votre serveur : il contient la configuration (fuseau horaire et langue) et reçoit les journaux d\'exécution.'
                    : 'The log-logoto channel must stay on your server. It holds the configuration (timezone and language) and receives the execution logs.'}
                </p>
                <p className="text-[#b9bbbe]">
                  {isFr
                    ? "Le bot enregistre sa configuration dans le sujet du salon (tz=...;lang=...). Il n'y publie un compte rendu que les jours où un changement programmé est appliqué."
                    : 'The bot stores its configuration in the channel topic (tz=...;lang=...). It only posts a summary on days when a scheduled change is applied.'}
                </p>
              </div>
            </section>
          )}

          {activeSection === 'how-it-works' && (
            <section className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                  {isFr ? 'Fonctionnement' : 'How it works'}
                </h1>
                <p className="text-base text-[#b9bbbe] leading-relaxed">
                  {isFr
                    ? 'Logoto lit les salons textuels de la catégorie privée Logoto pour planifier et appliquer les changements.'
                    : 'Logoto reads the text channels in the private Logoto category to schedule and apply changes.'}
                </p>
              </div>

              <div className="rounded-xl bg-[#2b2d31] border border-[#8c935d]/40 p-5 sm:p-6 text-[15px] leading-relaxed space-y-1.5">
                <p className="font-semibold text-[#a3ab72]">
                  {isFr ? 'Exécution à 00h00, heure locale' : 'Runs at 00:00 local time'}
                </p>
                <p className="text-[#b9bbbe]">
                  {isFr
                    ? 'Les changements sont appliqués chaque jour à 00h00, dans le fuseau horaire du serveur. Ce fuseau se modifie avec /settings ou depuis le Dashboard.'
                    : 'Changes are applied every day at 00:00 in the server\'s timezone. You can change the timezone with /settings or from the Dashboard.'}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#a3ab72] pb-2 border-b border-white/[0.08]">
                  {isFr ? 'Règles et limites' : 'Rules and limits'}
                </h2>
                <p className="text-[15px] text-[#b9bbbe]">
                  {isFr
                    ? "Pour respecter les limites de l'API Discord, Logoto applique trois règles :"
                    : 'To stay within Discord API rate limits, Logoto applies three rules:'}
                </p>
                <ol className="space-y-3">
                  {[
                    {
                      num: '01',
                      title: isFr ? 'Un seul changement par type et par jour' : 'One change per type per day',
                      desc: isFr
                        ? "Le nom, le logo, la bannière et le fond d'invitation peuvent chacun être modifiés une fois par jour."
                        : 'The name, icon, banner and invite splash can each be changed once per day.',
                    },
                    {
                      num: '02',
                      title: isFr ? 'Plusieurs types le même jour' : 'Several types on the same day',
                      desc: isFr
                        ? 'Vous pouvez modifier le logo et le nom (ou n\'importe quelle combinaison) le même jour. Les changements sont appliqués ensemble à minuit.'
                        : 'You can change the icon and the name (or any combination) on the same day. The changes are applied together at midnight.',
                    },
                    {
                      num: '03',
                      title: isFr ? 'Doublons' : 'Duplicates',
                      desc: isFr
                        ? 'Si plusieurs salons existent pour le même type à la même date (par exemple deux salons l-25-12), c\'est celui qui se trouve le plus haut dans la catégorie qui est utilisé.'
                        : 'If several channels exist for the same type on the same date, the one placed highest in the category is used.',
                    },
                  ].map((rule) => (
                    <li
                      key={rule.num}
                      className="rounded-xl bg-[#2b2d31] border border-white/[0.08] p-5 flex gap-4"
                    >
                      <span className="font-mono text-xs font-bold text-[#a3ab72] pt-1 tabular-nums shrink-0">
                        {rule.num}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-semibold text-[#F2F3F5] text-base">{rule.title}</h3>
                        <p className="text-sm sm:text-[15px] text-[#b9bbbe] leading-relaxed">
                          {rule.desc}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {activeSection === 'timezone' && (
            <section className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                  {isFr ? 'Fuseau horaire' : 'Timezone'}
                </h1>
                <p className="text-base text-[#b9bbbe] leading-relaxed">
                  {isFr
                    ? "Par défaut, Logoto applique les changements à 00h00 UTC. Lors de /setup, ou plus tard via /settings, vous pouvez choisir un fuseau IANA (heure d'été gérée automatiquement) ou un décalage fixe UTC±."
                    : 'By default, Logoto applies changes at 00:00 UTC. During /setup, or later with /settings, you can choose an IANA timezone (daylight saving time is handled automatically) or a fixed UTC± offset.'}
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-xl font-bold text-[#a3ab72] pb-2 border-b border-white/[0.08]">
                  {isFr ? 'Formats acceptés' : 'Accepted formats'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#2b2d31] border border-white/[0.08] p-5 space-y-3">
                    <h3 className="font-semibold text-[#F2F3F5] text-sm">
                      {isFr ? 'Fuseaux IANA (recommandé)' : 'IANA timezones (recommended)'}
                    </h3>
                    <div className="flex flex-wrap gap-2 font-mono text-xs text-[#a3ab72]">
                      {['Europe/Paris', 'Europe/London', 'America/Toronto', 'America/New_York', 'UTC'].map(
                        (tz) => (
                          <code
                            key={tz}
                            className="bg-[#1e1f22] px-2.5 py-1 rounded border border-white/[0.06]"
                          >
                            {tz}
                          </code>
                        )
                      )}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#2b2d31] border border-white/[0.08] p-5 space-y-3">
                    <h3 className="font-semibold text-[#F2F3F5] text-sm">
                      {isFr ? 'Décalages fixes UTC±' : 'Fixed UTC± offsets'}
                    </h3>
                    <div className="flex flex-wrap gap-2 font-mono text-xs text-[#a3ab72]">
                      {['UTC+1', 'UTC+2', 'UTC-5', '+5:30'].map((offset) => (
                        <code
                          key={offset}
                          className="bg-[#1e1f22] px-2.5 py-1 rounded border border-white/[0.06]"
                        >
                          {offset}
                        </code>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#2b2d31] border border-[#8c935d]/40 p-5 sm:p-6 text-[15px] text-[#b9bbbe] leading-relaxed">
                <strong className="text-[#a3ab72] block mb-1">
                  {isFr ? "Exemple" : 'Example'}
                </strong>
                {isFr
                  ? "Pour que les changements aient lieu à minuit, heure de Paris, toute l'année (heure d'été comprise), choisissez Europe/Paris dans /setup, /settings ou le Dashboard."
                  : 'To apply changes at midnight Paris time all year round (including daylight saving time), choose Europe/Paris in /setup, /settings or the Dashboard.'}
              </div>
            </section>
          )}

          {activeSection === 'commands' && (
            <section className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                  {isFr ? 'Commandes' : 'Commands'}
                </h1>
                <p className="text-base text-[#b9bbbe] leading-relaxed">
                  {isFr
                    ? 'Commandes slash disponibles dans Logoto :'
                    : 'Slash commands available in Logoto:'}
                </p>
              </div>

              <div className="rounded-xl bg-[#2b2d31] border border-white/[0.08] divide-y divide-white/[0.08]">
                {[
                  {
                    cmd: '/setup',
                    desc: isFr
                      ? 'Assistant de configuration : choix de la langue (FR/EN) et du fuseau horaire (IANA ou UTC±), création de la catégorie Logoto et du salon log-logoto.'
                      : 'Setup wizard: language (FR/EN) and timezone (IANA or UTC±), creation of the Logoto category and the log-logoto channel.',
                  },
                  {
                    cmd: '/settings',
                    desc: isFr
                      ? 'Panneau de gestion : fuseau horaire, langue, création, modification et suppression d\'événements, export et import de la configuration (.txt).'
                      : 'Management panel: timezone, language, creating, editing and deleting events, and exporting or importing the configuration (.txt).',
                  },
                  {
                    cmd: '/ping',
                    desc: isFr
                      ? 'Affiche la latence WebSocket et l\'état du bot.'
                      : 'Shows the WebSocket latency and the bot status.',
                  },
                  {
                    cmd: '/help',
                    desc: isFr
                      ? "Affiche l'aide : commandes, types d'événements et fuseaux horaires."
                      : 'Shows help: commands, event types and timezones.',
                  },
                  {
                    cmd: '/about',
                    desc: isFr
                      ? "Affiche les informations du bot, les liens utiles, le lien d'invitation et l'heure de démarrage."
                      : 'Shows bot information, useful links, the invite link and the start time.',
                  },
                ].map((item) => (
                  <div
                    key={item.cmd}
                    className="p-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5"
                  >
                    <code className="bg-[#1e1f22] border border-white/10 px-2.5 py-1 rounded text-xs sm:text-sm font-mono font-bold text-[#a3ab72] shrink-0 self-start">
                      {item.cmd}
                    </code>
                    <p className="text-[15px] text-[#b9bbbe] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === 'events' && (
            <section className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                  {isFr ? 'Ajouter un événement' : 'Add an event'}
                </h1>
                <p className="text-base text-[#b9bbbe] leading-relaxed">
                  {isFr
                    ? 'Depuis /settings ou le Dashboard, créez un événement dont le salon est nommé {type}-{jour}-{mois}. Types disponibles :'
                    : 'From /settings or the Dashboard, create an event whose channel is named {type}-{day}-{month}. Available types:'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  {
                    id: 'l' as const,
                    title: isFr ? 'Logo (l-JJ-MM)' : 'Logo (l-DD-MM)',
                    desc: isFr
                      ? 'Change l\'icône du serveur à la date choisie.'
                      : 'Changes the server icon on the chosen date.',
                  },
                  {
                    id: 'n' as const,
                    title: isFr ? 'Nom (n-JJ-MM)' : 'Name (n-DD-MM)',
                    desc: isFr
                      ? 'Change le nom du serveur à la date choisie.'
                      : 'Changes the server name on the chosen date.',
                  },
                  {
                    id: 'b' as const,
                    title: isFr ? 'Bannière (b-JJ-MM)' : 'Banner (b-DD-MM)',
                    desc: isFr
                      ? 'Applique une bannière (Boost niveau 2 minimum).'
                      : 'Applies a banner (Boost level 2 or higher).',
                  },
                  {
                    id: 'i' as const,
                    title: isFr ? "Fond d'invitation (i-JJ-MM)" : 'Invite splash (i-DD-MM)',
                    desc: isFr
                      ? "Applique un fond d'invitation (Boost niveau 1 minimum)."
                      : 'Applies an invite splash (Boost level 1 or higher).',
                  },
                ].map((card) => {
                  const active = selectedEvent === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedEvent(card.id)}
                      className={`text-left p-5 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8c935d]/15 border-[#a3ab72]'
                          : 'bg-[#2b2d31] border-white/[0.08] hover:border-[#8c935d]/50'
                      }`}
                    >
                      <h2
                        className={`font-display text-base font-bold mb-1 ${
                          active ? 'text-[#a3ab72]' : 'text-[#F2F3F5]'
                        }`}
                      >
                        {card.title}
                      </h2>
                      <p className="text-sm text-[#b9bbbe]">{card.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#2b2d31] border border-[#8c935d]/40 p-5 sm:p-6 space-y-4 text-[15px] text-[#b9bbbe]">
                {selectedEvent === 'l' && (
                  <>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2F3F5]">
                      {isFr ? 'Logo' : 'Icon'}
                    </h3>
                    <ol className="list-decimal pl-5 space-y-2.5">
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Format du salon :' : 'Channel format:'}
                        </strong>{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#a3ab72]">
                          l-[JOUR]-[MOIS]
                        </code>{' '}
                        ({isFr ? 'exemple :' : 'e.g.'}{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#F2F3F5]">
                          l-25-12
                        </code>
                        )
                      </li>
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Taille recommandée :' : 'Recommended size:'}
                        </strong>{' '}
                        {isFr
                          ? 'Image carrée de 512 × 512 pixels (.png, .jpg, .jpeg ou .gif), via un lien HTTPS permanent.'
                          : 'Square image of 512 × 512 pixels (.png, .jpg, .jpeg or .gif), via a permanent HTTPS link.'}
                      </li>
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Programmation :' : 'Scheduling:'}
                        </strong>{' '}
                        {isFr
                          ? "Depuis /settings → Créer un événement, depuis le Dashboard, ou en collant le lien permanent dans le sujet du salon."
                          : 'From /settings → Create event, from the Dashboard, or by pasting the permanent link in the channel topic.'}
                      </li>
                    </ol>
                  </>
                )}

                {selectedEvent === 'n' && (
                  <>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2F3F5]">
                      {isFr ? 'Nom du serveur' : 'Server name'}
                    </h3>
                    <ol className="list-decimal pl-5 space-y-2.5">
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Format du salon :' : 'Channel format:'}
                        </strong>{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#a3ab72]">
                          n-[JOUR]-[MOIS]
                        </code>{' '}
                        ({isFr ? 'exemple :' : 'e.g.'}{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#F2F3F5]">
                          n-1-1
                        </code>
                        )
                      </li>
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Valeur attendue :' : 'Expected value:'}
                        </strong>{' '}
                        {isFr
                          ? 'Le nouveau nom du serveur (2 à 100 caractères), enregistré dans le sujet du salon.'
                          : 'The new server name (2 to 100 characters), stored in the channel topic.'}
                      </li>
                    </ol>
                  </>
                )}

                {selectedEvent === 'b' && (
                  <>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2F3F5]">
                      {isFr ? 'Bannière' : 'Banner'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a3ab72]">
                      {isFr
                        ? 'Prérequis : le serveur doit être au moins au niveau de boost 2 pour afficher une bannière.'
                        : 'Requirement: the server must be at Boost level 2 or higher to display a banner.'}
                    </p>
                    <ol className="list-decimal pl-5 space-y-2.5">
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Format du salon :' : 'Channel format:'}
                        </strong>{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#a3ab72]">
                          b-[JOUR]-[MOIS]
                        </code>{' '}
                        ({isFr ? 'exemple :' : 'e.g.'}{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#F2F3F5]">
                          b-25-12
                        </code>
                        )
                      </li>
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Taille recommandée :' : 'Recommended size:'}
                        </strong>{' '}
                        {isFr
                          ? '960 × 540 pixels (16:9). Gardez les éléments importants au centre pour éviter qu\'ils soient recadrés.'
                          : '960 × 540 pixels (16:9). Keep important elements in the center so they are not cropped.'}
                      </li>
                    </ol>
                  </>
                )}

                {selectedEvent === 'i' && (
                  <>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2F3F5]">
                      {isFr
                        ? "Fond d'invitation"
                        : 'Invite splash'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#a3ab72]">
                      {isFr
                        ? "Prérequis : le serveur doit être au moins au niveau de boost 1 pour afficher un fond d'invitation."
                        : 'Requirement: the server must be at Boost level 1 or higher to display an invite splash.'}
                    </p>
                    <ol className="list-decimal pl-5 space-y-2.5">
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Format du salon :' : 'Channel format:'}
                        </strong>{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#a3ab72]">
                          i-[JOUR]-[MOIS]
                        </code>{' '}
                        ({isFr ? 'exemple :' : 'e.g.'}{' '}
                        <code className="bg-[#1e1f22] px-1.5 py-0.5 rounded text-[#F2F3F5]">
                          i-14-7
                        </code>
                        )
                      </li>
                      <li>
                        <strong className="text-[#F2F3F5]">
                          {isFr ? 'Taille recommandée :' : 'Recommended size:'}
                        </strong>{' '}
                        {isFr
                          ? '1920 × 1080 pixels (16:9), pour un rendu net sur ordinateur et sur mobile.'
                          : '1920 × 1080 pixels (16:9), for a sharp result on desktop and mobile.'}
                      </li>
                    </ol>
                  </>
                )}
              </div>
            </section>
          )}

          {activeSection === 'links' && (
            <section className="space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                  {isFr ? "Obtenir un lien d'image permanent" : 'Getting a permanent image link'}
                </h1>
                <p className="text-base text-[#b9bbbe] leading-relaxed">
                  {isFr
                    ? "Pour que Logoto puisse appliquer une image à une date future, son lien doit rester accessible en permanence. Les liens du CDN Discord expirent rapidement : utilisez un hébergeur durable."
                    : 'For Logoto to apply an image on a future date, its link must stay accessible permanently. Discord CDN links expire quickly, so use a reliable host.'}
                </p>
              </div>

              <div
                role="tablist"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#2b2d31] border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={imageHostTab === 'github'}
                  onClick={() => setImageHostTab('github')}
                  className={`h-10 px-4 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    imageHostTab === 'github'
                      ? 'bg-[#8c935d] text-[#F2F3F5]'
                      : 'text-[#b9bbbe] hover:text-[#F2F3F5]'
                  }`}
                >
                  {isFr ? 'GitHub (recommandé)' : 'GitHub (recommended)'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={imageHostTab === 'imgbb'}
                  onClick={() => setImageHostTab('imgbb')}
                  className={`h-10 px-4 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    imageHostTab === 'imgbb'
                      ? 'bg-[#8c935d] text-[#F2F3F5]'
                      : 'text-[#b9bbbe] hover:text-[#F2F3F5]'
                  }`}
                >
                  ImgBB / Imgur
                </button>
              </div>

              {imageHostTab === 'github' ? (
                <div className="rounded-xl bg-[#2b2d31] border border-white/[0.08] p-5 sm:p-6 space-y-5 text-[15px] text-[#b9bbbe] overflow-hidden">
                  <h3 className="font-display text-lg font-bold text-[#F2F3F5]">
                    {isFr ? 'Héberger sur GitHub' : 'Host on GitHub'}
                  </h3>
                  <ol className="list-decimal pl-5 space-y-3">
                    <li>
                      <strong className="text-[#F2F3F5]">
                        {isFr ? 'Créez un dépôt public :' : 'Create a public repository:'}
                      </strong>{' '}
                      {isFr
                        ? 'Sur GitHub, cliquez sur New repository, donnez-lui un nom et cochez « Add a README file ».'
                        : 'On GitHub, click New repository, name it and check "Add a README file".'}
                    </li>
                    <li>
                      <strong className="text-[#F2F3F5]">
                        {isFr ? 'Ajoutez vos images :' : 'Upload your images:'}
                      </strong>{' '}
                      {isFr
                        ? 'Cliquez sur « Add file » → « Upload files », déposez vos images, puis validez avec « Commit changes ».'
                        : 'Click "Add file" → "Upload files", drop your images, then click "Commit changes".'}
                    </li>
                    <li>
                      <strong className="text-[#F2F3F5]">
                        {isFr ? "Récupérez le lien brut (Raw) :" : 'Get the Raw link:'}
                      </strong>{' '}
                      {isFr
                        ? 'Ouvrez l\'image sur GitHub, puis cliquez sur « Raw ». Le lien doit commencer par :'
                        : 'Open the image on GitHub, then click "Raw". The link should start with:'}{' '}
                      <code className="inline-block mt-1 bg-[#1e1f22] px-2 py-0.5 rounded text-xs sm:text-sm text-[#a3ab72] break-all">
                        https://raw.githubusercontent.com/...
                      </code>
                    </li>
                  </ol>
                  <div className="rounded-lg bg-[#1e1f22] border border-[#8c935d]/40 p-4 text-xs sm:text-sm space-y-2 overflow-hidden">
                    <strong className="text-[#a3ab72] block">
                      {isFr ? 'Astuce' : 'Tip'}
                    </strong>
                    <p className="text-[#b9bbbe]">
                      {isFr ? 'Remplacez :' : 'Replace:'}
                    </p>
                    <code className="block bg-[#23252a] px-3 py-2 rounded font-mono text-xs text-[#F2F3F5]/80 break-all">
                      {isFr
                        ? 'github.com/utilisateur/depot/blob/main/image.png'
                        : 'github.com/user/repo/blob/main/image.png'}
                    </code>
                    <p className="text-[#b9bbbe]">
                      {isFr ? 'par :' : 'with:'}
                    </p>
                    <code className="block bg-[#23252a] px-3 py-2 rounded font-mono text-xs text-[#a3ab72] break-all">
                      {isFr
                        ? 'raw.githubusercontent.com/utilisateur/depot/main/image.png'
                        : 'raw.githubusercontent.com/user/repo/main/image.png'}
                    </code>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-[#2b2d31] border border-white/[0.08] p-5 sm:p-6 space-y-4 text-[15px] text-[#b9bbbe]">
                  <h3 className="font-display text-lg font-bold text-[#F2F3F5]">
                    {isFr ? 'Hébergeurs gratuits (ImgBB / Imgur)' : 'Free hosts (ImgBB / Imgur)'}
                  </h3>
                  <ol className="list-decimal pl-5 space-y-3">
                    <li>
                      {isFr ? 'Rendez-vous sur ' : 'Visit '}
                      <a
                        href="https://imgbb.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#a3ab72] underline inline-flex items-center gap-1"
                      >
                        ImgBB
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>{' '}
                      {isFr ? 'ou ' : 'or '}
                      <a
                        href="https://imgur.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#a3ab72] underline inline-flex items-center gap-1"
                      >
                        Imgur
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>{' '}
                      {isFr
                        ? "et envoyez votre image sans date d'expiration."
                        : 'and upload your image without an expiration date.'}
                    </li>
                    <li>
                      {isFr
                        ? 'Copiez impérativement le « lien direct » (Direct Link), qui se termine par .png, .jpg ou .gif.'
                        : 'Copy the "Direct Link", which ends in .png, .jpg or .gif.'}
                    </li>
                  </ol>
                </div>
              )}

              <p className="text-sm text-[#b9bbbe]">
                {isFr ? "Besoin d'aide ? " : 'Need help? '}
                <a
                  href={EXTERNAL_LINKS.supportInvite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a3ab72] underline"
                >
                  {isFr ? 'Rejoindre le serveur support' : 'Join the support server'}
                </a>
                .
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
