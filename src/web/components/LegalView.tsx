import { EXTERNAL_LINKS, UI_COPY } from '../translations';
import type { WebLocale } from '../types';

interface LegalViewProps {
  locale: WebLocale;
  onLocaleChange: (locale: WebLocale) => void;
  onSelectSection?: (hash: '#tos' | '#privacy') => void;
}

export function LegalView({ locale, onSelectSection }: LegalViewProps) {
  const isFr = locale === 'fr';
  const copy = UI_COPY[locale].legal;

  return (
    <div className="max-w-[1320px] w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-10 lg:py-12 flex-1 animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12">
        <aside className="md:w-60 shrink-0">
          <div className="md:sticky md:top-24">
            <nav
              aria-label={isFr ? 'Navigation légale' : 'Legal navigation'}
              className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0"
            >
              <a
                href="#tos"
                onClick={(e) => {
                  if (onSelectSection) {
                    e.preventDefault();
                    onSelectSection('#tos');
                  }
                }}
                className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-[#F2F3F5]/85 hover:text-[#a3ab72] hover:bg-[#2b2d31] border border-transparent hover:border-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                {copy.tosLink}
              </a>
              <a
                href="#privacy"
                onClick={(e) => {
                  if (onSelectSection) {
                    e.preventDefault();
                    onSelectSection('#privacy');
                  }
                }}
                className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-[#F2F3F5]/85 hover:text-[#a3ab72] hover:bg-[#2b2d31] border border-transparent hover:border-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                {copy.privacyLink}
              </a>
            </nav>
          </div>
        </aside>

        <div className="hidden md:block w-px bg-white/[0.08] shrink-0" aria-hidden="true" />

        <main className="flex-1 min-w-0 w-full md:max-w-4xl space-y-14 pb-8">
          <section id="tos" className="space-y-5 scroll-mt-24">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                {isFr ? "Conditions générales d'utilisation (CGU)" : 'Terms of Service (ToS)'}
              </h1>
              <p className="text-xs text-[#b9bbbe] tabular-nums">
                {isFr ? 'Dernière mise à jour : 11/07/2026' : 'Last updated: 2026-07-11'}
              </p>
            </div>

            <div className="space-y-4 text-[15px] text-[#b9bbbe] leading-relaxed">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#a3ab72] pt-2 pb-1.5 border-b border-white/[0.08]">
                {isFr ? '1. Acceptation des conditions' : '1. Acceptance of Terms'}
              </h2>
              <p>
                {isFr
                  ? "Logoto est un service fourni par un développeur indépendant, Galaxie_S9. En ajoutant Logoto à votre serveur Discord et en l'utilisant, vous acceptez les présentes conditions générales d'utilisation (CGU)."
                  : 'Logoto is a service provided by an independent developer, Galaxie_S9. By adding Logoto to your Discord server and using it, you agree to these Terms of Service.'}
              </p>

              <h2 className="font-display text-lg sm:text-xl font-bold text-[#a3ab72] pt-2 pb-1.5 border-b border-white/[0.08]">
                {isFr ? '2. Description du service' : '2. Description of Service'}
              </h2>
              <p>
                {isFr
                  ? "Logoto est un bot Discord qui permet aux administrateurs de modifier automatiquement le logo, la bannière, le fond d'invitation et le nom de leur serveur à des dates programmées, à l'aide des commandes /setup et /settings."
                  : 'Logoto is a Discord bot that lets server administrators automatically change their server\'s icon, banner, invite splash and name on scheduled dates, using the /setup and /settings commands.'}
              </p>

              <h2 className="font-display text-lg sm:text-xl font-bold text-[#a3ab72] pt-2 pb-1.5 border-b border-white/[0.08]">
                {isFr ? "3. Obligations de l'utilisateur" : '3. User obligations'}
              </h2>
              <ol className="list-decimal pl-5 space-y-2.5">
                <li>
                  <strong className="text-[#F2F3F5]">
                    {isFr ? 'Respect des règles de Discord :' : 'Discord Compliance:'}
                  </strong>{' '}
                  {isFr ? "Vous devez respecter les " : 'You must comply with the '}
                  <a
                    href={EXTERNAL_LINKS.discordTerms}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a3ab72] underline"
                  >
                    {isFr ? "Conditions d'utilisation de Discord" : 'Discord Terms of Service'}
                  </a>{' '}
                  {isFr ? 'et les ' : 'and '}
                  <a
                    href={EXTERNAL_LINKS.discordGuidelines}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a3ab72] underline"
                  >
                    {isFr ? 'Règles de la communauté' : 'Community Guidelines'}
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-[#F2F3F5]">
                    {isFr ? 'Permissions :' : 'Permissions:'}
                  </strong>{' '}
                  {isFr
                    ? 'La configuration de Logoto nécessite la permission Gérer le serveur.'
                    : 'Configuring Logoto requires the Manage Server permission.'}
                </li>
                <li>
                  <strong className="text-[#F2F3F5]">
                    {isFr ? 'Contenu :' : 'Content:'}
                  </strong>{' '}
                  {isFr
                    ? "Il est interdit de programmer des visuels ou des noms illégaux, offensants, haineux ou portant atteinte à des droits d'auteur."
                    : 'You may not schedule names or visuals that are illegal, hateful, offensive or that infringe copyright.'}
                </li>
              </ol>

              <h2 className="font-display text-lg sm:text-xl font-bold text-[#a3ab72] pt-2 pb-1.5 border-b border-white/[0.08]">
                {isFr ? '4. Propriété intellectuelle et contact' : '4. Intellectual property and contact'}
              </h2>
              <p>
                {isFr
                  ? 'Le code source de Logoto est publié sous licence MIT sur '
                  : 'The Logoto source code is published under the MIT license on '}
                <a
                  href={EXTERNAL_LINKS.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a3ab72] underline"
                >
                  GitHub
                </a>
                {isFr
                  ? '. Les logos et noms configurés demeurent la propriété exclusive de leurs auteurs. Contact : '
                  : '. Logos and server names remain the sole property of their respective owners. Contact: '}
                <a href={EXTERNAL_LINKS.contactEmail} className="text-[#a3ab72] underline">
                  galaxies9@duck.com
                </a>
                .
              </p>
            </div>
          </section>

          <section id="privacy" className="space-y-5 pt-10 border-t border-white/[0.08] scroll-mt-24">
            <div className="space-y-1.5">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F3F5] tracking-tight">
                {isFr ? 'Politique de confidentialité' : 'Privacy Policy'}
              </h1>
              <p className="text-xs text-[#b9bbbe] tabular-nums">
                {isFr ? 'Dernière mise à jour : 11/07/2026' : 'Last updated: 2026-07-11'}
              </p>
            </div>

            <div className="space-y-4 text-[15px] text-[#b9bbbe] leading-relaxed">
              <p>
                {isFr
                  ? 'Logoto n\'utilise aucune base de données externe et limite les données collectées au strict nécessaire. Toute la configuration est enregistrée dans la catégorie privée Logoto de votre serveur Discord.'
                  : 'Logoto does not use an external database and limits the data it handles to what is strictly necessary. All configuration is stored in the private Logoto category of your Discord server.'}
              </p>

              <div className="rounded-xl bg-[#2b2d31] border border-[#8c935d]/40 p-5 text-sm sm:text-[15px] text-[#F2F3F5]/90">
                <strong className="text-[#a3ab72]">
                  {isFr ? 'Logoto ne conserve pas : ' : 'Logoto does not store: '}
                </strong>
                {isFr
                  ? 'les messages privés, le contenu des salons de discussion, les adresses IP des utilisateurs, l\'historique des membres ni aucune donnée personnelle sensible.'
                  : 'direct messages, the content of chat channels, users\' IP addresses, member history or any sensitive personal data.'}
              </div>

              <h2 className="font-display text-lg sm:text-xl font-bold text-[#a3ab72] pt-2 pb-1.5 border-b border-white/[0.08]">
                {isFr ? 'Données traitées et RGPD' : 'Data processed and GDPR'}
              </h2>
              <ul className="list-disc pl-5 space-y-2.5">
                <li>
                  {isFr
                    ? 'Les identifiants de serveur (Guild ID) et les salons de la catégorie Logoto : fuseau horaire, langue, noms et liens programmés.'
                    : 'Server IDs (Guild IDs) and the channels of the Logoto category: timezone, language, scheduled names and links.'}
                </li>
                <li>
                  {isFr
                    ? 'Si vous retirez le bot ou supprimez la catégorie Logoto, la configuration associée est supprimée immédiatement. Contact RGPD : '
                    : 'If you remove the bot or delete the Logoto category, the associated configuration is deleted immediately. GDPR contact: '}
                  <a href={EXTERNAL_LINKS.contactEmail} className="text-[#a3ab72] underline">
                    galaxies9@duck.com
                  </a>
                  .
                </li>
              </ul>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
