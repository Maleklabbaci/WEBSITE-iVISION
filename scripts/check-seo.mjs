import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const base = 'https://ivision.agency';
const routes = [
  'agence-marketing-digital-algerie.html',
  'creation-contenu-algerie.html',
  'publicite-meta-google-ads-algerie.html',
  'creation-site-web-algerie.html',
];
const read = (file) => readFileSync(path.join(dist, file), 'utf8');
const homepage = read('index.html');
const sitemap = read('sitemap.xml');
const titles = new Set();
const descriptions = new Set();
const oneOfferRoute = 'one-offer.html';
const oneOfferUrl = `${base}/${oneOfferRoute}`;
const openGraphImageUrl = `${base}/images/ivision-open-graph.jpg`;
const openGraphImagePath = path.join(dist, 'images/ivision-open-graph.jpg');

assert.ok(existsSync(openGraphImagePath), 'La nouvelle image Open Graph doit être copiée dans le build.');
assert.ok(statSync(openGraphImagePath).size <= 200 * 1024, 'L’image Open Graph doit rester légère pour le partage.');
assert.ok(homepage.includes(`<meta property="og:image" content="${openGraphImageUrl}" />`), 'L’accueil doit utiliser la nouvelle image Open Graph.');
assert.ok(homepage.includes('<meta property="og:image:width" content="1200" />'));
assert.ok(homepage.includes('<meta property="og:image:height" content="630" />'));
assert.ok(homepage.includes('<meta property="og:image:type" content="image/jpeg" />'));
assert.ok(homepage.includes(`<meta name="twitter:image" content="${openGraphImageUrl}" />`), 'La carte Twitter doit utiliser la nouvelle image Open Graph.');
assert.ok(homepage.includes('<meta property="og:image:alt" content="iVISION Agency : Votre activité. Plus visible. Contenu, publicité et automatisation pour votre entreprise." />'));
const faviconPath = path.join(dist, 'favicon-ivision-512.png');
assert.ok(existsSync(faviconPath), 'Le nouveau favicon iVISION doit être copié dans le build.');
assert.ok(statSync(faviconPath).size <= 20 * 1024, 'Le favicon doit rester léger.');
assert.ok(homepage.includes('<link rel="icon" type="image/png" sizes="512x512" href="/favicon-ivision-512.png" />'));
assert.ok(!homepage.includes('/favicon.svg'), 'L’accueil ne doit plus pointer vers l’ancien favicon SVG.');

assert.match(homepage, /<div id="root"><div[^>]+>/, 'Accueil non pré-rendu dans le build.');
assert.equal([...homepage.matchAll(/<h1\b/g)].length, 1, 'Un seul H1 sur l’accueil pré-rendu.');
const heroMarkup = homepage.match(/<section id="accueil"[\s\S]*?<\/section>/)?.[0];
assert.ok(heroMarkup, 'Le hero doit être pré-rendu.');
assert.match(heroMarkup, /Tout votre[\s\S]*?marketing\.[\s\S]*?Un seul forfait\./, 'Le titre éditorial doit rester visible dans le HTML pré-rendu.');
assert.match(heroMarkup, /MARKETING DIGITAL · ALGÉRIE/);
assert.match(heroMarkup, /Demander un rappel/);
assert.match(heroMarkup, /class="iv-hero-background" aria-hidden="true"/);
assert.match(heroMarkup, /src="\/images\/ivision-hero-office-2x\.webp"/);
assert.match(heroMarkup, /srcSet="\/images\/ivision-hero-office-1x\.webp 736w, \/images\/ivision-hero-office-2x\.webp 1472w, \/images\/ivision-hero-office-3x\.webp 2048w"/i, 'Le hero doit servir une version adaptée à la densité d’écran.');
assert.match(heroMarkup, /sizes="100vw"/);
assert.match(heroMarkup, /alt=""/);
assert.match(heroMarkup, /class="iv-hero-divider" aria-hidden="true"/);
assert.match(heroMarkup, /viewBox="0 0 1440 120"/);
assert.equal((heroMarkup.match(/class="iv-hero-social-badge /g) || []).length, 6, 'Six petits logos doivent entourer le titre du hero.');
for (const platform of ['facebook', 'instagram', 'tiktok', 'snapchat', 'youtubeshorts', 'googleads']) {
  assert.match(heroMarkup, new RegExp(`iv-hero-social-badge--${platform}`), `Logo social manquant : ${platform}`);
}
assert.doesNotMatch(heroMarkup, /iv-hero-social-badge--meta/, 'Le logo Meta doit être retiré du hero.');
const leftHeroSocial = heroMarkup.match(/<div class="iv-hero-social-pair iv-hero-social-pair--left">([\s\S]*?)<\/div>/)?.[1] ?? '';
const rightHeroSocial = heroMarkup.match(/<div class="iv-hero-social-pair iv-hero-social-pair--right">([\s\S]*?)<\/div>/)?.[1] ?? '';
assert.equal((leftHeroSocial.match(/class="iv-hero-social-badge /g) || []).length, 3, 'Trois logos doivent former l’arc gauche.');
assert.equal((rightHeroSocial.match(/class="iv-hero-social-badge /g) || []).length, 3, 'Trois logos doivent former l’arc droit.');
assert.doesNotMatch(heroMarkup, /iv-hero-showcase/, 'La photo du hero ne doit plus être rendue dans un petit cadre.');
const heroPreloadHints = homepage.match(/<link rel="preload"[^>]*(?:imageSrcSet|imagesrcset)="[^"]*ivision-hero-office[^"]*"[^>]*\/?\s*>/gi) || [];
assert.equal(heroPreloadHints.length, 1, 'Le hero doit avoir une seule indication de préchargement responsive.');
assert.match(heroPreloadHints[0], /imagesizes="100vw"/i);
assert.match(heroPreloadHints[0], /href="\/images\/ivision-hero-office-2x\.webp"/i);
const heroImage1x = path.join(dist, 'images/ivision-hero-office-1x.webp');
const heroImage2x = path.join(dist, 'images/ivision-hero-office-2x.webp');
const heroImage3x = path.join(dist, 'images/ivision-hero-office-3x.webp');
assert.ok(existsSync(heroImage1x), 'La photo 1× du hero doit être copiée dans le build.');
assert.ok(existsSync(heroImage2x), 'La photo 2× du hero doit être copiée dans le build.');
assert.ok(existsSync(heroImage3x), 'La photo 3× du hero doit être copiée dans le build.');
assert.ok(statSync(heroImage1x).size <= 70 * 1024, 'La photo 1× du hero doit rester sous 70 Ko.');
assert.ok(statSync(heroImage2x).size <= 180 * 1024, 'La photo 2× du hero doit rester sous 180 Ko.');
assert.ok(statSync(heroImage3x).size <= 300 * 1024, 'La photo 3× du hero doit rester sous 300 Ko.');
assert.equal((heroMarkup.match(/class="iv-hero-cta"/g) || []).length, 1, 'Le hero doit proposer un seul CTA principal.');
assert.doesNotMatch(heroMarkup, /iv-hero-inclusions|Audit gratuit|Nos services|iv-hero-scroll|iv-hero-stats-card/, 'Le hero reste centré sur la promesse, le rappel et le visuel éditorial.');
assert.doesNotMatch(homepage, /iv-home-price-banner|iv-home-price-band/, 'La bande tarifaire ne doit plus apparaître sous le hero.');
assert.doesNotMatch(homepage, /120[\s,]?000\s*(?:DA|دج)|30[\s,]?000\s*(?:DA|دج)|6\s+vidéos?|4\s+designs?|six videos|four designs|ستة فيديوهات|أربعة تصاميم/i, 'Les prix et volumes fixes de l’offre ne doivent pas apparaître sur l’accueil.');
assert.match(homepage, /Vidéo &amp; design/, 'La création vidéo et le design restent présentés comme des catégories de services.');
assert.match(homepage, /Publicité Meta/, 'La publicité Meta reste présentée comme une catégorie de service.');
assert.equal([...homepage.matchAll(/id="rappel"/g)].length, 1, 'Une seule destination de rappel doit être présente.');
assert.match(homepage, /class="iv-header-cta" href="#rappel"/);
assert.match(homepage, /class="iv-mobile-cta-btn" href="#rappel"/);
assert.match(homepage, /class="iv-editorial-primary-link" href="#rappel"/);
assert.match(homepage, /href="\/#rappel" class="site-footer-talk"/);
assert.match(homepage, /href="\/#rappel" class="iv-work-secondary-cta"/);
assert.match(homepage, /href="\/#rappel" class="flex min-h-12[^\"]*"/);
assert.match(homepage, /class="iv-recall-form"/);
for (const field of ['firstName', 'company', 'phone', 'wilaya', 'priority', 'privacyConsent']) {
  assert.match(homepage, new RegExp(`name="${field}"`), `Champ de rappel manquant : ${field}`);
}
assert.match(homepage, /href="https:\/\/dc16\.shop\/"/, 'Le projet DC16 × WYN doit rester accessible depuis l’accueil.');
const primaryNavMarkup = homepage.match(/<nav class="iv-nav"[\s\S]*?<\/nav>/)?.[0];
assert.ok(primaryNavMarkup, 'La navigation principale doit être pré-rendue.');
assert.equal((primaryNavMarkup.match(/<a href="#(?:accueil|about)"/g) || []).length, 2, 'Accueil et À propos doivent rester directement accessibles.');
assert.equal((primaryNavMarkup.match(/class="iv-nav-trigger"/g) || []).length, 3, 'Services, Projets et Pages doivent ouvrir des listes.');
assert.match(primaryNavMarkup, /<span>Pages<\/span>/, 'Le menu Pages doit regrouper les liens secondaires.');
assert.ok(homepage.includes(`href="/${oneOfferRoute}"`), 'One Offer doit être accessible depuis le menu Services.');
const homepageHeroCss = readFileSync(path.resolve('blue-crystal-overrides.css'), 'utf8').split("/* The user's office photo now covers the complete, centered homepage hero. */")[1] ?? '';
assert.ok(
  homepageHeroCss.includes('min-height: clamp(36rem, 82svh, 50rem);') &&
  homepageHeroCss.includes('.iv-hero-background {') &&
  homepageHeroCss.includes('position: absolute;') &&
  homepageHeroCss.includes('object-fit: cover;') &&
  homepageHeroCss.includes('@media (min-width: 769px)') &&
  homepageHeroCss.includes('min-height: clamp(38rem, 88svh, 56rem);') &&
  homepageHeroCss.includes('object-position: center 20%;') &&
  homepageHeroCss.includes('justify-content: center;') &&
  homepageHeroCss.includes('rgba(7, 30, 71, .68)') &&
  homepageHeroCss.includes('@media (max-width: 768px)') &&
  homepageHeroCss.includes('min-height: inherit !important;') &&
  homepageHeroCss.includes('position: fixed !important;') &&
  homepageHeroCss.includes('.iv-site-frame-home > .iv-header:not(.is-scrolled)') &&
  homepageHeroCss.includes('background: transparent !important;') &&
  homepageHeroCss.includes('.iv-site-frame-home > .iv-header.is-scrolled') &&
  homepageHeroCss.includes('background: #FFFFFF !important;') &&
  homepageHeroCss.includes('filter: brightness(0) invert(1) !important;') &&
  homepageHeroCss.includes('.iv-hero-divider {') &&
  homepageHeroCss.includes('height: clamp(5rem, 11vw, 9rem);') &&
  homepageHeroCss.includes('fill: #FFFFFF;') &&
  homepageHeroCss.includes('.iv-hero-title-stage {') &&
  homepageHeroCss.includes('.iv-hero-social-row {') &&
  homepageHeroCss.includes('left: 24%;') &&
  homepageHeroCss.includes('right: 24%;') &&
  homepageHeroCss.includes('left: 12%;') &&
  homepageHeroCss.includes('right: 12%;') &&
  homepageHeroCss.includes('top: calc(50% - .975rem);') &&
  homepageHeroCss.includes('width: clamp(1.65rem, 2.4vw, 1.95rem);') &&
  homepageHeroCss.includes('color: #071E47;') &&
  homepageHeroCss.includes('animation: iv-hero-social-float 1.8s ease-in-out infinite;') &&
  homepageHeroCss.includes('@keyframes iv-hero-social-float') &&
  homepageHeroCss.includes('@media (max-width: 900px)') &&
  homepageHeroCss.includes('--iv-social-orbit-edge: clamp(7.8rem, 24vw, 12rem);') &&
  homepageHeroCss.includes('--iv-social-orbit-mid: clamp(8.6rem, 27vw, 13rem);') &&
  homepageHeroCss.includes('left: calc(50% - var(--iv-social-orbit-edge));') &&
  homepageHeroCss.includes('right: calc(50% - var(--iv-social-orbit-edge));') &&
  homepageHeroCss.includes('left: calc(50% - var(--iv-social-orbit-mid));') &&
  homepageHeroCss.includes('width: clamp(1rem, 2.6vw, 1.25rem);') &&
  homepageHeroCss.includes('@media (min-width: 769px) and (max-width: 900px)') &&
  homepageHeroCss.includes('--iv-social-orbit-edge: 8.5rem;') &&
  homepageHeroCss.includes('@media (prefers-reduced-motion: reduce)') &&
  homepageHeroCss.includes('animation: none;'),
  'Le hero doit garder sa photo, sa navigation adaptative, sa vague et six logos identiques autour du titre en orbite circulaire.'
);
assert.ok(existsSync(path.join(dist, 'images/portfolio-cabinet-noura-1280.webp')), 'Capture réelle du projet manquante.');
assert.match(homepage, /"@type": "Organization"/);
assert.match(homepage, /"@type": "WebSite"/);
assert.match(homepage, /<link rel="canonical" href="https:\/\/ivision\.agency\/"/);
assert.doesNotMatch(homepage, /<!--\$!-->|200\+|98%|"addressLocality"/);

for (const route of routes) {
  const url = `${base}/${route}`;
  const html = read(route);
  assert.match(html, /<html lang="fr-DZ">/);
  assert.match(html, /<main id="contenu">/);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Un seul H1 attendu : ${route}`);
  assert.doesNotMatch(html, /<meta name="robots" content="noindex/i);
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `Canonique manquant : ${route}`);
  assert.ok(html.includes(`<meta property="og:url" content="${url}"`), `OG URL manquante : ${route}`);
  assert.ok(html.includes(`<link rel="stylesheet" href="/seo/landing.css"`), `CSS manquant : ${route}`);
  assert.ok(homepage.includes(`href="/${route}"`), `Lien sur l'accueil manquant : ${route}`);

  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && description, `Titre et description requis : ${route}`);
  assert.ok(!titles.has(title) && !descriptions.has(description), `Métadonnées dupliquées : ${route}`);
  titles.add(title);
  descriptions.add(description);

  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
  assert.equal(jsonLd.length, 1, `Un seul schema JSON-LD attendu : ${route}`);
  const graph = JSON.parse(jsonLd[0][1])['@graph'];
  assert.equal(graph.find((item) => item['@type'] === 'WebPage')?.url, url);
  const service = graph.find((item) => item['@type'] === 'Service');
  assert.equal(service?.provider?.['@id'], `${base}/#organization`);
  assert.equal(service?.areaServed?.name, 'Algérie');
  const breadcrumb = graph.find((item) => item['@type'] === 'BreadcrumbList');
  assert.equal(breadcrumb?.itemListElement.at(-1)?.item, url);
  assert.doesNotMatch(jsonLd[0][1], /"(aggregateRating|review|addressLocality)"/);

  for (const other of routes.filter((item) => item !== route)) {
    assert.ok(html.includes(`href="/${other}"`), `Lien croisé manquant : ${route} → ${other}`);
  }

  for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:seo\/|images\/|favicon)[^"]+)"/g)) {
    assert.ok(existsSync(path.join(dist, asset.slice(1))), `Asset introuvable : ${asset} (${route})`);
  }
}

const oneOffer = read(oneOfferRoute);
assert.match(oneOffer, /<html lang="fr-DZ"/);
assert.match(oneOffer, /<main id="contenu">/);
assert.equal([...oneOffer.matchAll(/<h1\b/g)].length, 1, 'One Offer doit avoir un seul H1.');
const oneOfferHeader = oneOffer.match(/<header class="iv-header oo-header">[\s\S]*?<\/header>/)?.[0] ?? '';
assert.equal([...oneOffer.matchAll(/class="oo-language-switch\b/g)].length, 1, 'Un seul sélecteur de langue doit être présent.');
assert.ok(oneOfferHeader.includes('class="oo-language-switch oo-header-language-switch"') && !oneOffer.includes('iv-floating-language-switch'), 'Le sélecteur de langue doit rester dans l’en-tête supérieur sticky.');
assert.ok(oneOffer.includes(`<link rel="canonical" href="${oneOfferUrl}"`), 'Canonique de One Offer manquant.');
assert.ok(oneOffer.includes(`<meta property="og:url" content="${oneOfferUrl}"`), 'OG URL de One Offer manquante.');
assert.equal((oneOffer.match(/<footer class="oo-footer">/g) ?? []).length, 1, 'One Offer doit avoir un seul footer propre.');
const oneOfferFooterMarkup = oneOffer.match(/<footer class="oo-footer">[\s\S]*?<\/footer>/)?.[0] ?? '';
assert.ok(oneOfferFooterMarkup.includes('class="oo-footer-brand"') && oneOfferFooterMarkup.includes('data-i18n="footerText"') && oneOfferFooterMarkup.includes('data-current-year'), 'Le footer doit présenter la marque, une courte description et l’année de copyright.');
for (const route of ['/creation-contenu-algerie.html', '/creation-site-web-algerie.html', '/publicite-meta-google-ads-algerie.html', '/agence-marketing-digital-algerie.html', '/blog/']) {
  assert.ok(oneOfferFooterMarkup.includes(`href="${route}"`), `Lien de service ou de blog absent du footer : ${route}`);
}
assert.ok(oneOffer.includes('href="mailto:contact@ivision.agency"') && oneOffer.includes('href="tel:+213542586904"') && oneOffer.includes('href="tel:+213697660969"') && oneOffer.includes('href="https://wa.me/213542586904"'), 'Le footer doit proposer e-mail, téléphones et WhatsApp.');
assert.ok(oneOffer.includes('href="https://www.instagram.com/ivision_agency/"') && oneOffer.includes('href="https://web.facebook.com/agencyivision"') && oneOffer.includes('href="https://www.tiktok.com/@ivisionagency1"'), 'Le footer doit contenir les trois réseaux officiels.');
assert.ok(oneOffer.includes('href="/blog/"') && oneOffer.includes('data-policy-open="privacy"') && oneOffer.includes('data-policy-open="terms"') && oneOffer.includes('aria-controls="oo-policy-dialog"') && oneOffer.includes('id="oo-policy-dialog"') && oneOffer.includes('role="dialog" aria-modal="true"'), 'Le footer doit lier le blog et ouvrir ses deux panneaux légaux accessibles.');
assert.equal(oneOffer.split('</html>').length, 2, 'Le document One Offer doit se terminer par un seul </html>.');
assert.equal(oneOffer.slice(oneOffer.lastIndexOf('</html>') + '</html>'.length).trim(), '', 'Aucun fragment ne doit rester après la fin du document.');
assert.ok(oneOffer.includes('120 000') && oneOffer.includes('6 vidéos') && oneOffer.includes('4 designs graphiques'), 'Le prix et les livrables confirmés de One Offer doivent être visibles.');
assert.ok(oneOffer.includes('class="oo-hero oo-hero-centered"') && oneOffer.includes('class="oo-hero-visual"'), 'Le hero One Offer doit être centré et textuel.');
const oneOfferHero = oneOffer.match(/<section class="oo-hero oo-hero-centered"[\s\S]*?<\/section>/)?.[0];
assert.ok(oneOfferHero, 'Le hero One Offer doit être présent.');
assert.ok(oneOfferHero.includes('data-i18n="lead">Vidéos pro, Designs, Facebook &amp; Instagram, Meta Ads et assistant IA 24h/24</p>'), 'Le hero doit présenter les services sans répéter les volumes ni le tarif.');
assert.ok(oneOfferHero.indexOf('class="oo-hero-actions"') < oneOfferHero.indexOf('class="oo-hero-showreel"') && oneOfferHero.indexOf('class="oo-hero-showreel"') < oneOfferHero.indexOf('class="oo-hero-visual"'), 'La vidéo doit apparaître entre les boutons du hero et la formule 6 + 4.');
assert.ok(oneOffer.includes('class="oo-hero-showreel-frame"') && oneOffer.includes('class="oo-showreel-ratio" aria-hidden="true">16:9'), 'Le cadre vidéo 16:9 doit être prêt à recevoir la vidéo du client.');
assert.doesNotMatch(oneOffer, /<iframe[^>]+drive\.google\.com/, 'Ne pas afficher une vidéo de démo avant l’envoi du bon fichier par le client.');
assert.doesNotMatch(oneOffer, /oo-client-logo-card/, 'Les logos One Offer ne doivent pas être enfermés dans des cadres.');
assert.doesNotMatch(oneOffer, /oo-client-logo-filter-defs|oo-client-logo-monochrome-blue|flood-color="#0554F9"/, 'Les logos doivent conserver leurs détails en noir et blanc, sans être recolorés en bleu uni.');
for (const [logo, alt, width, height] of [['lecmo', 'LECMO', '296', '479'], ['eminora', 'Eminora', '926', '1243'], ['bissane', 'Bissane', '455', '315'], ['nspear', 'NSPEAR Agency', '239', '77'], ['ab-travaux', 'AB Travaux', '281', '86']]) {
  const logoTag = [...oneOffer.matchAll(/<li><img\b[^>]*><\/li>/g)].map(([tag]) => tag).find((tag) => tag.includes(`/images/client-logos/${logo}.webp`)) ?? '';
  assert.ok(logoTag.includes(`alt="${alt}"`), `Logo client ou texte alternatif incorrect : ${logo}`);
  assert.ok(logoTag.includes(`width="${width}" height="${height}"`), `Dimensions du logo incorrectes : ${logo}`);
  assert.ok(existsSync(path.join(dist, 'images/client-logos', `${logo}.webp`)), `Fichier du logo absent du build : ${logo}`);
}
assert.ok(!oneOffer.includes('class="oo-hero-art"'), 'Le hero One Offer ne doit pas réintroduire l’ancienne illustration intégrée.');
assert.ok(oneOffer.includes('30 000') && oneOffer.includes('2 déplacements inclus') && oneOffer.includes('3 mois'), 'Les conditions confirmées de sponsoring, de production et d’engagement doivent apparaître.');
assert.ok(oneOffer.includes('Premier mois, puis engagement de 3 mois.') && oneOffer.includes('À la fin du premier mois, l’engagement de 3 mois est signé'), 'Le premier mois doit précéder la signature de l’engagement de 3 mois.');
assert.equal([...oneOffer.matchAll(/class="oo-deliverable oo-deliverable-/g)].length, 4, 'Les quatre volets de One Offer doivent être visibles.');
assert.equal([...oneOffer.matchAll(/class="oo-mini-tile oo-mini-tile-video"/g)].length, 6, 'Le résumé doit illustrer les six vidéos avec six vignettes.');
assert.equal([...oneOffer.matchAll(/class="oo-mini-tile oo-mini-tile-design"/g)].length, 4, 'Le résumé doit illustrer les quatre designs avec quatre vignettes.');
assert.equal([...oneOffer.matchAll(/class="oo-hero-unit oo-hero-unit-(?:video|design)"/g)].length, 2, 'Le résumé doit afficher deux cadres de même niveau : vidéos et designs.');
assert.doesNotMatch(oneOffer, /oo-formula-symbol|oo-hero-unit-total|<strong>10<\/strong>/, 'Le résumé ne doit plus afficher de signes +/=/10 contenus.');
const oneOfferPortfolioSource = read('portfolio-social-media-algerie.html');
assert.doesNotMatch(oneOffer, /thumbnail\?id=(?:1JU3K4s7p5myTzKDtNdxrfbgv25TpHZOM|15RQ5OxKuW5uQ9JtMWZjsSvsBU745Sfvd|16UUQHdIdYNI7pTzxUaB1HapwgJdDSePw|1FOlgIZSHEP22Y-DrpacRR_0thwqdAG9Y)/, 'Les anciens visuels dominés par le jaune et le rose ne doivent plus être sélectionnés.');
for (const assetId of ['1Av_YYq_H8Ur0CbyGiyg6B0N1EDx2ZJA-', '1xwmqUfxhQ_lj8NC7X98P2fcssiHR7k4j', '1hAi2_Ob-LzOV13jiwjXWijI3Otd79skF', '15Z1gwzxIGqZmCDWHx8rZ-Jf29s2XdyX-', '1ekdsU1Jhm-Iqo8Na-hIUe1AnscckoZGm', '1rWpj2DHFPMIkbpRBIBESIPufUjEUT3ov', '1t6uRX4MK5P7NydLV7yW8A8qsQx99NjUA', '1xWaGUwodHcBYlIpFAYK8IuyZBGOx070Y', '1L3PrxUlZv9cH-VB6oNJHLINN56yJzj0S', '1E8o4-9F26Tz_bR6rsul6y74NlLFFlNC4']) {
  assert.ok(oneOffer.includes(`thumbnail?id=${assetId}`) && oneOfferPortfolioSource.includes(`thumbnail?id=${assetId}`), `La vignette One Offer doit provenir du portfolio : ${assetId}`);
}
assert.ok(oneOffer.includes('class="oo-meta-lockup"') && oneOffer.includes('class="oo-meta-mark"') && oneOffer.includes('class="oo-meta-wordmark">Meta</span>') && oneOffer.includes('Facebook <i aria-hidden="true">·</i> Instagram'), 'Le budget de sponsoring doit être associé au logo Meta et aux plateformes.');
assert.doesNotMatch(oneOffer, /(?:id="faq"|href="#faq"|oo-faq|data-i18n="faq)/i, 'La section FAQ, ses questions et son lien doivent être supprimés.');
const oneOfferMarqueeStart = oneOffer.indexOf('<section class="oo-marquee-section" aria-labelledby="oo-marquee-title">');
const oneOfferContactStart = oneOffer.indexOf('<section class="oo-contact" id="contact"');
const oneOfferMarquee = oneOffer.match(/<section class="oo-marquee-section"[\s\S]*?<\/section>/)?.[0] ?? '';
assert.ok(oneOfferMarqueeStart >= 0 && oneOfferMarqueeStart < oneOfferContactStart, 'Le marquee doit précéder le contact.');
assert.ok(oneOfferMarquee.includes('aria-labelledby="oo-marquee-title"') && oneOfferMarquee.includes('id="oo-marquee-title"') && oneOfferMarquee.includes('class="oo-marquee-heading"') && oneOfferMarquee.includes('data-i18n="marqueeEyebrow"') && oneOfferMarquee.includes('data-i18n="marqueeBody"') && oneOfferMarquee.includes('class="oo-marquee-lane" aria-hidden="true"') && oneOfferMarquee.includes('class="oo-marquee-group" role="list"') && oneOfferMarquee.includes('class="oo-marquee-group" aria-hidden="true"'), 'Le marquee B2B doit avoir un titre clair, une piste lisible et masquer les doublons.');
assert.equal([...oneOfferMarquee.matchAll(/class="oo-marquee-track(?: oo-marquee-track-reverse)?"/g)].length, 2, 'Le marquee doit afficher deux pistes animées en sens opposés.');
assert.equal([...oneOfferMarquee.matchAll(/class="oo-marquee-card"/g)].length, 24, 'Les deux pistes doivent dupliquer les six témoignages pour assurer un défilement continu.');
assert.equal([...oneOfferMarquee.matchAll(/role="listitem"/g)].length, 6, 'Les six témoignages originaux doivent être accessibles une seule fois.');
assert.equal([...oneOfferMarquee.matchAll(/class="oo-marquee-avatar"/g)].length, 24, 'Les avatars doivent rester présents sous forme de monogrammes, sans dépendance externe.');
assert.doesNotMatch(oneOfferMarquee, /images\.unsplash\.com|<img\b/, 'Les témoignages ne doivent pas utiliser de photos stock qui pourraient être prises pour les clients.');
assert.ok(oneOffer.includes('id="oo-offer-form"') && oneOffer.includes('name="fullName"') && oneOffer.includes('name="phone"'), 'Le formulaire de rappel One Offer doit être présent.');
assert.ok(oneOffer.includes('name="availability"') && oneOffer.includes('name="note"') && oneOffer.includes('id="oo-form-message"'), 'Le formulaire One Offer doit demander les disponibilités et laisser un champ de note.');
assert.ok(oneOffer.includes('id="oo-form-availability-trigger"') && oneOffer.includes('id="oo-availability-calendar"') && oneOffer.includes('data-i18n="availabilityLocked"'), 'La disponibilité doit proposer un calendrier avec le message de verrouillage.');
assert.equal([...oneOffer.matchAll(/\bid="oo-form-note"/g)].length, 1, 'L’identifiant du texte de confidentialité doit rester unique.');
assert.ok(oneOffer.includes('name="privacyConsent"') && oneOffer.includes('value="one_offer_landing_form"'), 'Le formulaire One Offer doit recueillir le consentement et identifier sa source.');
assert.equal([...oneOffer.matchAll(/href="#oo-offer-form"/g)].length, 3, 'Les CTA de rappel, y compris dans le footer, doivent pointer vers le formulaire One Offer.');
assert.doesNotMatch(oneOffer, /href="\/#rappel"/, 'Les CTA One Offer ne doivent pas renvoyer au formulaire de la page d’accueil.');
assert.ok(homepage.includes(`href="/${oneOfferRoute}"`), 'Lien vers One Offer absent de l’accueil.');
assert.ok(existsSync(path.join(dist, 'seo/one-offer.css')) && existsSync(path.join(dist, 'seo/one-offer.js')));
const oneOfferCss = read('seo/one-offer.css');
assert.ok(oneOfferCss.includes('.oo-footer-main { display: grid; grid-template-columns: minmax(14rem, .82fr) minmax(0, 1.8fr);') && oneOfferCss.includes('.oo-footer-main { grid-template-columns: minmax(0, 1fr);') && oneOfferCss.includes('@media (max-width: 560px)') && oneOfferCss.includes('.oo-footer-groups { grid-template-columns: repeat(2, minmax(0, 1fr));'), 'Le footer One Offer doit se replier en colonnes sur tablette et mobile.');
const sharedBrandCss = read('ivision-brand.css');
assert.ok(sharedBrandCss.includes('body > header:not(.page-header):not(.iv-header)') && !/^[\t ]*header:not\(\.page-header\):not\(\.iv-header\)/m.test(sharedBrandCss), 'Les styles du blog doivent cibler son en-tête de page, pas les en-têtes sémantiques des composants.');
assert.match(oneOfferCss, /\.oo-header\.iv-header,\s*\.oo-header\.iv-header\.is-scrolled\s*\{[^}]*z-index:\s*10000 !important;/, 'La navigation One Offer doit rester au premier plan.');
assert.match(oneOfferCss, /\.oo-header-language-switch\s*\{[^}]*position:\s*relative;[^}]*z-index:\s*1;/, 'Le sélecteur de langue doit être rattaché à l’en-tête supérieur.');
assert.match(oneOfferCss, /\.oo-deliverables\s*\{[^}]*grid-template-columns:\s*repeat\(4, minmax\(0, 1fr\)\);[\s\S]*?\.oo-deliverables \.oo-deliverable\s*\{[^}]*border:\s*1px solid #DCE8F6;[^}]*border-radius:\s*1\.35rem;[^}]*background:\s*linear-gradient/s, 'Les quatre volets doivent rester présentés dans de vraies cartes lisibles.');
assert.ok(oneOfferCss.includes('.oo-marquee-section {') && oneOfferCss.includes('.oo-marquee-lane {\n  overflow: hidden;\n  direction: ltr;') && oneOfferCss.includes('.oo-marquee-track {\n  display: flex;\n  width: max-content;\n  direction: ltr;') && oneOfferCss.includes('@keyframes oo-marquee-scroll') && oneOfferCss.includes('.oo-marquee-track-reverse { animation-duration: 56s; animation-direction: reverse; }') && oneOfferCss.includes('mask-image: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%)'), 'Le marquee doit afficher des cartes animées en continu, dans les deux sens et sans rognage brutal sur les bords.');
assert.ok(oneOfferCss.includes('.oo-marquee-heading {') && oneOfferCss.includes('@media (max-width: 1100px)') && oneOfferCss.includes('.oo-marquee-card {') && oneOfferCss.includes('width: clamp(17rem, 22vw, 19rem);') && oneOfferCss.includes('height: 10rem;') && oneOfferCss.includes('-webkit-line-clamp: 3;') && oneOfferCss.includes('@media (max-width: 480px)'), 'Les cartes B2B doivent garder une hauteur et une lecture homogènes sur petit écran.');
assert.match(oneOfferCss, /@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?\.oo-marquee-track\s*\{[^}]*animation:\s*none !important;/, 'Le mouvement du marquee doit respecter la préférence de réduction des animations.');
assert.ok(oneOfferCss.includes('@media (prefers-reduced-motion: no-preference)') && oneOfferCss.includes('@keyframes oo-title-slam') && oneOfferCss.includes('@keyframes oo-frame-sweep') && oneOfferCss.includes('@keyframes oo-number-impact') && oneOfferCss.includes('@keyframes oo-price-sweep'), 'One Offer doit avoir un hero et des chiffres animés avec énergie.');
assert.ok(oneOffer.includes('class="oo-hero-visual" data-reveal data-reveal-delay="3"') && [...oneOffer.matchAll(/class="oo-deliverable oo-deliverable-[^"]+" data-reveal data-reveal-delay="[1-4]"/g)].length === 4, 'Le visuel du hero et les quatre volets doivent apparaître en cascade au défilement.');
const oneOfferShowreelCss = oneOfferCss.match(/\.oo-hero-showreel-frame\s*\{[^}]*\}/)?.[0] ?? '';
const oneOfferCalendarCss = oneOfferCss.match(/\.oo-availability-calendar\s*\{[^}]*\}/)?.[0] ?? '';
const oneOfferLogoCss = oneOfferCss.match(/\.oo-client-logo-list img\s*\{[^}]*\}/)?.[0] ?? '';
const oneOfferLogoItemCss = oneOfferCss.match(/\.oo-client-logo-list li\s*\{[^}]*\}/)?.[0] ?? '';
const oneOfferLogoListCss = oneOfferCss.match(/\.oo-client-logo-list\s*\{[^}]*\}/)?.[0] ?? '';
const designedSummaryCss = oneOfferCss.slice(oneOfferCss.lastIndexOf('/* Portfolio-sourced creative cards'));
assert.ok(oneOfferCss.includes('.oo-calendar-day.is-available') && oneOfferCss.includes('.oo-availability-calendar[data-locked="true"] .oo-calendar-locked'), 'Le calendrier de disponibilité doit distinguer les dates et afficher son aide de verrouillage.');
assert.ok(oneOfferCalendarCss.includes('position: relative;') && oneOfferCalendarCss.includes('width: min(100%, 24rem);') && oneOfferCalendarCss.includes('margin-block-start: .55rem;'), 'Le calendrier doit rester dans le flux du formulaire et garder une largeur confortable.');
assert.ok(oneOfferLogoCss && /filter:\s*grayscale\(1\) contrast\(1\.35\)/.test(oneOfferLogoCss) && !/url\(|sepia\(|hue-rotate|opacity\(/.test(oneOfferLogoCss) && !/border|background|box-shadow/.test(oneOfferLogoCss), 'Les logos One Offer doivent avoir un noir marqué, des détails en nuances de gris et aucun cadre ni fond.');
assert.ok(oneOfferLogoListCss.includes('display: flex;') && oneOfferLogoListCss.includes('justify-content: center;') && oneOfferLogoListCss.includes('gap:'), 'Les logos doivent être rapprochés et centrés sans être enfermés dans des cadres.');
assert.ok(oneOfferLogoItemCss.includes('width: auto;') && oneOfferLogoItemCss.includes('flex: 0 0 auto;') && !oneOfferCss.includes('.oo-client-logo-list li { width: 7rem;'), 'Les logos doivent conserver leur largeur naturelle et éviter les grandes cases vides sur mobile.');
assert.doesNotMatch(oneOfferCss, /\.oo-client-logo-card/, 'La feuille One Offer ne doit pas réintroduire des cartes autour des logos.');
assert.match(designedSummaryCss, /\.oo-hero-visual\s*\{[^}]*border:\s*0;[^}]*background:\s*transparent;[^}]*box-shadow:\s*none;/s, 'Le résumé doit conserver un habillage léger, sans grand panneau de fond.');
assert.match(designedSummaryCss, /\.oo-hero-content-cards\s*\{[^}]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\);[^}]*align-items:\s*stretch;/s, 'Les cadres vidéos et designs doivent partager la même taille sur grand écran.');
assert.match(designedSummaryCss, /\.oo-portfolio-thumbnails-video\s*\{[^}]*grid-template-columns:\s*repeat\(6, minmax\(0, 1fr\)\);/s, 'Les six vidéos doivent rester visibles en une bande de miniatures compacte.');
assert.match(designedSummaryCss, /\.oo-portfolio-thumbnails-design\s*\{[^}]*grid-template-columns:\s*repeat\(4, minmax\(0, 1fr\)\);/s, 'Les quatre designs doivent rester visibles en une bande de miniatures compacte.');
assert.match(designedSummaryCss, /\.oo-mini-tile-video\s*\{[^}]*aspect-ratio:\s*9\s*\/\s*16;/s, 'Les vignettes vidéo doivent conserver le format du portfolio.');
assert.match(designedSummaryCss, /\.oo-mini-tile-design\s*\{[^}]*aspect-ratio:\s*4\s*\/\s*5;/s, 'Les vignettes design doivent conserver le format du portfolio.');
assert.match(designedSummaryCss, /\.oo-unit-summary > strong\s*\{[^}]*position:\s*absolute;[^}]*z-index:\s*4;[^}]*border:\s*0;[^}]*background:\s*transparent;[^}]*box-shadow:\s*none;[^}]*font-size:\s*clamp\(3\.5rem/s, 'Les nombres 06 et 04 doivent apparaître en grand, sans cadre, au-dessus des miniatures.');
assert.match(designedSummaryCss, /\.oo-mini-tile img\s*\{[^}]*filter:\s*blur\(1\.5px\) saturate\(\.78\) hue-rotate\(-5deg\);/s, 'Les miniatures doivent être légèrement floutées et harmonisées en couleur.');
assert.match(designedSummaryCss, /\.oo-mini-tile-video::after\s*\{[^}]*background:\s*rgba\(5,84,249,\.2\);/s, 'Les miniatures vidéo doivent partager une légère teinte bleue.');
assert.match(designedSummaryCss, /\.oo-mini-tile-design::before\s*\{[^}]*background:\s*rgba\(80,186,250,\.2\);/s, 'Les designs choisis doivent partager une légère teinte bleu ciel.');
assert.match(designedSummaryCss, /\.oo-hero-unit\s*\{[^}]*border:\s*0;[^}]*background:\s*transparent;[^}]*box-shadow:\s*none;/s, 'Les volumes doivent rester sans cadres visibles.');
assert.match(designedSummaryCss, /\.oo-price-main\s*\{[^}]*border:\s*1px solid rgba\(80,186,250,\.42\);[^}]*background:\s*radial-gradient/s, 'Le tarif mensuel doit être mis en avant dans une carte visible.');
assert.match(designedSummaryCss, /\.oo-price-sponsor\s*\{[^}]*border:\s*1px solid #D1E4F8;[^}]*background:\s*linear-gradient/s, 'Le budget Meta doit être présenté dans sa propre carte.');
assert.match(designedSummaryCss, /\.oo-price-sponsor > \.oo-meta-channels\s*\{[^}]*color:\s*#465F7D;/, 'Les plateformes dans la carte Meta doivent rester lisibles sur le fond clair.');
assert.match(oneOfferCss, /\.oo-client-logo-list img\.oo-client-logo-bissane\s*\{[^}]*max-height:\s*3\.2rem;/, 'Le logo Bissane doit rester légèrement réduit.');
assert.match(oneOfferCss, /\.oo-client-logo-list img\.oo-client-logo-wide\s*\{[^}]*max-width:\s*8\.25rem;[^}]*max-height:\s*2\.75rem;/, 'Les logos NSPEAR et AB Travaux doivent rester légèrement réduits.');
assert.ok(existsSync(path.join(dist, 'images/one-offer/office-background.webp')), 'La photo de fond du hero One Offer doit être copiée dans le build.');
assert.ok(oneOffer.includes('class="oo-hero-stage"') && oneOfferCss.includes('.oo-hero-stage::before') && oneOfferCss.includes("background-image: url('/images/one-offer/office-background.webp')") && oneOfferCss.includes('opacity: .12;'), 'La photo doit commencer en haut de page derrière l’en-tête, sur son propre calque à faible opacité.');
assert.ok(oneOfferCss.includes('.oo-header.iv-header,') && oneOfferCss.includes('.oo-header.iv-header.is-scrolled') && oneOfferCss.includes('background: transparent !important;') && oneOfferCss.includes('background: #FFFFFF !important;') && oneOfferCss.includes('.oo-hero-stage::after') && oneOfferCss.includes('rgba(255,255,255,.62) 58%, #FFFFFF 100%'), 'L’en-tête doit être transparent en haut, blanc au défilement, et la photo finir par un fondu blanc.');
assert.match(oneOfferShowreelCss, /aspect-ratio:\s*16\s*\/\s*9;/, 'Le lecteur One Offer doit garder un ratio vidéo 16:9.');
assert.doesNotMatch(oneOfferShowreelCss, /aspect-ratio:\s*9\s*\/\s*16/, 'Le lecteur One Offer ne doit pas revenir au format portrait.');
const oneOfferScript = read('seo/one-offer.js');
assert.equal([...oneOfferScript.matchAll(/\blead\s*:/g)].length, 3, 'La description du hero One Offer doit être traduite dans les trois langues.');
for (const key of ['footerCta', 'footerHome', 'footerServices', 'footerContact', 'footerFollow', 'footerPrivacy', 'footerTerms', 'privacyTitle', 'privacyIntro', 'privacyDataTitle', 'privacyDataBody', 'privacyUseTitle', 'privacyUseBody', 'privacySecurityTitle', 'privacySecurityBody', 'termsTitle', 'termsIntro', 'termsServicesTitle', 'termsServicesBody', 'termsCommitmentTitle', 'termsCommitmentBody', 'termsOwnershipTitle', 'termsOwnershipBody', 'policyClose', 'policyOkay']) {
  assert.equal([...oneOfferScript.matchAll(new RegExp(`\\b${key}\\s*:`, 'g'))].length, 3, `La clé de pied de page ${key} doit être traduite en français, anglais et arabe.`);
}
assert.ok(oneOfferScript.includes("querySelectorAll('[data-policy-open]')") && oneOfferScript.includes("event.key === 'Escape'") && oneOfferScript.includes("[data-current-year]"), 'Les panneaux légaux doivent s’ouvrir/se fermer au clavier et afficher l’année courante.');
for (const key of ['detailTitle', 'detailBody', 'commitmentLabel', 'commitmentValue']) {
  assert.equal([...oneOfferScript.matchAll(new RegExp(`\\b${key}\\s*:`, 'g'))].length, 3, `La modalité ${key} doit être traduite en français, anglais et arabe.`);
}
for (const key of new Set([...oneOfferMarquee.matchAll(/data-i18n="((?:marquee|testimonial)[^"]+)"/g)].map(([, value]) => value))) {
  assert.equal([...oneOfferScript.matchAll(new RegExp(`\\b${key}\\s*:`, 'g'))].length, 3, `La clé ${key} doit être traduite en français, anglais et arabe.`);
}
assert.ok(oneOfferScript.includes("classList.toggle('is-scrolled', window.scrollY > 10)") && oneOfferScript.includes("addEventListener('scroll', updateHeaderBackground, { passive: true })"), 'Le fond blanc de l’en-tête doit s’activer pendant le défilement.');
assert.ok(oneOfferScript.includes('consent?.checked') && oneOfferScript.includes("button.disabled = !unlocked || button.dataset.selectable !== 'true'"), 'Le choix d’une date doit rester bloqué tant que les champs requis et le consentement ne sont pas remplis.');
assert.ok(oneOfferScript.includes("availabilityCalendar.scrollIntoView({ block: 'nearest' })"), 'À l’ouverture, le calendrier doit rester visible dans la fenêtre, y compris sur mobile.');
const formsparkId = readFileSync(path.resolve('lib/config.ts'), 'utf8').match(/FORMSPARK_ID\s*=\s*[\"']([^\"']+)[\"']/)?.[1];
assert.ok(formsparkId && oneOfferScript.includes(`https://submit-form.com/${formsparkId}`), 'Le formulaire One Offer doit utiliser le même endpoint Formspark que le site.');
assert.ok(oneOfferScript.includes("availability: String(fields.get('availability') || '').trim()") && oneOfferScript.includes("note: String(fields.get('note') || '').trim()"), 'Les disponibilités et la note doivent être envoyées avec la demande.');
const oneOfferTitle = oneOffer.match(/<title>([^<]+)<\/title>/)?.[1];
const oneOfferDescription = oneOffer.match(/<meta name="description" content="([^"]+)"/)?.[1];
assert.ok(oneOfferTitle && oneOfferDescription && !titles.has(oneOfferTitle) && !descriptions.has(oneOfferDescription), 'Métadonnées uniques requises pour One Offer.');
titles.add(oneOfferTitle);
descriptions.add(oneOfferDescription);
const oneOfferSchemas = [...oneOffer.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
assert.equal(oneOfferSchemas.length, 1, 'Un seul schéma JSON-LD attendu pour One Offer.');
const oneOfferGraph = JSON.parse(oneOfferSchemas[0][1])['@graph'];
assert.equal(oneOfferGraph.find((item) => item['@type'] === 'WebPage')?.url, oneOfferUrl);
const oneOfferService = oneOfferGraph.find((item) => item['@type'] === 'Service');
assert.equal(oneOfferService?.provider?.['@id'], `${base}/#organization`);
assert.equal(oneOfferService?.areaServed?.name, 'Algérie');
assert.equal(oneOfferService?.offers?.price, '120000');
assert.equal(oneOfferService?.offers?.priceCurrency, 'DZD');
assert.equal(oneOfferGraph.find((item) => item['@type'] === 'BreadcrumbList')?.itemListElement.at(-1)?.item, oneOfferUrl);
for (const [, asset] of oneOffer.matchAll(/(?:src|href)="(\/(?:seo\/|images\/|favicon)[^"]+)"/g)) {
  const assetPath = asset.split('?')[0];
  assert.ok(existsSync(path.join(dist, assetPath.slice(1))), `Asset introuvable : ${asset} (One Offer)`);
}

const webPage = read('creation-site-web-algerie.html');
const webQuoteLink = 'href="/#/devis?service=site-web"';
assert.match(webPage, /<body class="web-landing">/);
assert.ok(webPage.includes('src="/images/project-fidali.webp"'), 'Aperçu réel manquant dans le hero web.');
assert.equal([...webPage.matchAll(/class="project"/g)].length, 2, 'L’offre web doit montrer deux aperçus et renvoyer au portfolio complet.');
assert.ok([...webPage.matchAll(/href="\/#\/devis\?service=site-web"/g)].length >= 3, 'Les appels à l’action web doivent ouvrir le devis adapté.');
assert.ok(homepage.includes(webQuoteLink), 'Le parcours web doit être lié depuis l’accueil.');
assert.ok(homepage.includes('<a class="iv-work-panel-link" href="/portfolio-sites-web-algerie.html"><span>Voir tous les sites</span>'), 'Le portfolio web doit être visible depuis le panneau des sites sur l’accueil.');
assert.ok(homepage.includes('href="/portfolio-social-media-algerie.html#videos"'), 'Le portfolio vidéo doit être visible depuis le panneau vidéo sur l’accueil.');
const homeSiteUrls = [...homepage.matchAll(/class="iv-work-site-card" href="([^"]+)"/g)].map(([, url]) => url);
assert.deepEqual(homeSiteUrls, [
  'https://dc16.shop/',
  'https://movesmart-ecru.vercel.app/',
  'https://fidali.vercel.app/',
  'https://white-aura.vercel.app/',
], 'La galerie de sites doit présenter les quatre projets dans le rail de l’accueil.');
const homeVideoIds = [...homepage.matchAll(/href="https:\/\/drive\.google\.com\/file\/d\/([^/]+)\/view"/g)].map(([, id]) => id);
assert.deepEqual(homeVideoIds, [
  '1Av_YYq_H8Ur0CbyGiyg6B0N1EDx2ZJA-',
  '1xs1u7YaUMqrtLxdnnz9N-sUnH1U3eC6p',
  '1xwmqUfxhQ_lj8NC7X98P2fcssiHR7k4j',
  '1hLdRrKt3u7QeYoDZNiHGBg_jvzxZz4dp',
], 'L’accueil conserve iVISION Ads et La Payette et remplace les deux autres vidéos par les nouveaux extraits choisis.');
assert.ok(webPage.includes('href="/portfolio-sites-web-algerie.html"'), 'L’offre web doit conduire au portfolio dédié.');
assert.doesNotMatch(webPage, /href="\/#\/devis"/, 'Ne pas envoyer un projet web vers le devis de pack mensuel.');
assert.ok(webPage.includes('mailto:contact@ivision.agency?subject=Demande%20de%20site%20web'), 'Alternative de contact web manquante.');

const webPortfolioRoute = 'portfolio-sites-web-algerie.html';
const socialPortfolioRoute = 'portfolio-social-media-algerie.html';
const webPortfolioUrl = `${base}/${webPortfolioRoute}`;
const socialPortfolioUrl = `${base}/${socialPortfolioRoute}`;
const webPortfolio = read(webPortfolioRoute);
const socialPortfolio = read(socialPortfolioRoute);
for (const [route, html, url] of [
  [webPortfolioRoute, webPortfolio, webPortfolioUrl],
  [socialPortfolioRoute, socialPortfolio, socialPortfolioUrl],
]) {
  assert.match(html, /<html lang="fr-DZ">/);
  assert.match(html, /<main id="contenu">/);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Un seul H1 attendu : ${route}`);
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `Canonique manquant : ${route}`);
  assert.ok(html.includes(`<meta property="og:url" content="${url}"`), `OG URL manquante : ${route}`);
  for (const css of ['landing.css', 'portfolio.css']) assert.ok(html.includes(`href="/seo/${css}"`));
  for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:seo\/|images\/|favicon)[^"]+)"/g)) {
    assert.ok(existsSync(path.join(dist, asset.slice(1))), `Asset introuvable : ${asset} (${route})`);
  }
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${anchor}"`), `Ancre #${anchor} sans cible : ${route}`);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && description && !titles.has(title) && !descriptions.has(description), `Métadonnées uniques requises : ${route}`);
  titles.add(title);
  descriptions.add(description);
  assert.ok(homepage.includes(`href="/${route}"`), `Accès depuis l’accueil manquant : ${route}`);
}
assert.doesNotMatch(webPortfolio, /<meta name="robots" content="noindex/i);
assert.ok(webPortfolio.includes('href="/#/devis?service=site-web"'));
assert.ok(webPortfolio.includes('href="/creation-site-web-algerie.html"'));
assert.ok(webPortfolio.includes('href="/portfolio-social-media-algerie.html"'));
const portfolioSchemas = [...webPortfolio.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
assert.equal(portfolioSchemas.length, 1);
const portfolioGraph = JSON.parse(portfolioSchemas[0][1])['@graph'];
assert.equal(portfolioGraph.find((item) => item['@type'] === 'CollectionPage')?.url, webPortfolioUrl);
assert.equal(portfolioGraph.find((item) => item['@type'] === 'BreadcrumbList')?.itemListElement.at(-1)?.item, webPortfolioUrl);
// Les huit sites actuellement présentés doivent rester identifiables. D'autres cartes peuvent être ajoutées sans figer leur nombre ici.
const expectedSites = [
  { id: 'jawebflow', name: 'JawebFlow', image: 'portfolio-jawebflow.webp' },
  { id: 'dc16', name: 'DC16 X WYN', image: 'portfolio-dc16-story.webp', url: 'https://dc16.shop/' },
  { id: 'efolio', name: 'eFOLIO', image: 'portfolio-efolio.webp' },
  { id: 'ivision', name: 'iVISION', image: 'portfolio-ivision.webp', url: `${base}/` },
  { id: 'sawtify', name: 'Sawtify', image: 'portfolio-sawtify.webp' },
  { id: 'white-aura', name: 'White Aura', image: 'portfolio-white-aura.webp', url: 'https://white-aura.vercel.app/' },
  { id: 'movesmart', name: 'MoveSmart', image: 'portfolio-movesmart.webp', url: 'https://movesmart-ecru.vercel.app/' },
  { id: 'fidali', name: 'Fidali', image: 'project-fidali.webp', url: 'https://fidali.vercel.app/' },
  { id: 'cabinet-noura', name: 'Cabinet Noura', image: 'portfolio-cabinet-noura.webp', url: 'https://cabinet-noura.vercel.app/' },
  { id: 'el-chifa', name: 'Clinique El Chifa', image: 'portfolio-clinique-el-chifa.webp', url: 'https://clinique-el-chifa-urgences.vercel.app/' },
];
for (const [id, url] of [['abdou-zouheir', 'https://www.abdouzouheir.space/'], ['ivision-ad', 'https://www.ivisionads.online/'], ['nspear', 'https://www.nspearagency.online/']]) {
  assert.ok(webPortfolio.includes(`id="${id}"`) && webPortfolio.includes(`href="${url}"`), `Projet manquant : ${id}`);
}
const listedSites = portfolioGraph.find((item) => item['@type'] === 'ItemList')?.itemListElement;
const projects = [...webPortfolio.matchAll(/<article class="pf-project(?: [^"]+)?" id="([^"]+)" aria-labelledby="([^"]+)">([\s\S]*?)<\/article>/g)]
  .map(([, id, titleId, markup]) => ({ id, titleId, markup }));
assert.ok(projects.length >= expectedSites.length, 'Un projet reçu manque au portfolio web.');
assert.equal(listedSites?.length, projects.length, 'La liste structurée doit inclure chaque projet une seule fois.');
assert.deepEqual(listedSites.map((item) => item.position), projects.map((_, index) => index + 1));
assert.equal(new Set(projects.map(({ id }) => id)).size, projects.length, 'Identifiants de projets uniques requis.');
assert.equal(new Set(listedSites.map(({ name }) => name)).size, listedSites.length, 'Ne pas dédoubler un site.');
for (const [index, { id, titleId, markup }] of projects.entries()) {
  const name = markup.match(new RegExp(`<h3 id="${titleId}">([^<]+)<\\/h3>`))?.[1];
  const image = markup.match(/<img src="(\/images\/[^\"]+)" alt="([^\"]+)" width="\d+" height="\d+" loading="lazy"/)?.[1];
  const zoom = markup.match(/<a class="pf-project-zoom" href="([^"]+)" target="_blank" rel="noopener noreferrer" aria-label="([^"]+)"/);
  const link = markup.match(/<a class="pf-project-link" href="([^"]+)"/)?.[1];
  assert.ok(name, `Titre attendu : #${id}`);
  if (image) {
    assert.equal(zoom?.[1], image, `Capture agrandissable attendue : #${id}`);
    assert.match(zoom?.[2] ?? '', /en grand/, `Nom du lien vers la capture attendu : #${id}`);
    assert.ok(existsSync(path.join(dist, image.slice(1))), `Capture introuvable : ${image}`);
  } else {
    assert.match(markup, /class="pf-project-placeholder"/, `Présentation attendue : #${id}`);
  }
  assert.equal(name, listedSites[index].name, `Nom incohérent dans la liste structurée : #${id}`);
  assert.ok(webPortfolio.includes(`href="#${id}"`), `Navigation vers le projet manquante : #${id}`);
  assert.equal(listedSites[index].url, link ? new URL(link, `${base}/`).href : undefined, `Ne pas inventer de lien pour ${name}.`);
  if (link) assert.doesNotMatch(markup, /class="pf-project-pending"/, `Adresse déjà renseignée : ${name}`);
  else assert.match(markup, /class="pf-project-pending"/, `Informer si le lien de visite manque : ${name}`);
  assert.match(markup, /class="pf-category"/, `Présentation du site manquante : ${name}`);
}
for (const { id, name, image, url } of expectedSites) {
  const project = projects.find((item) => item.id === id);
  assert.ok(project?.markup.includes(`<h3 id="${id}-title">${name}</h3>`), `Site manquant : ${name}`);
  assert.ok(project.markup.includes(`src="/images/${image}"`), `Nouvelle capture manquante : ${name}`);
  assert.equal(listedSites[projects.indexOf(project)].url, url, `Adresse de visite non confirmée : ${name}`);
}
assert.ok(projects.find(({ id }) => id === 'ivision')?.markup.includes('Site de l\'agence · Projet interne'), 'Le site iVISION doit rester distinct des projets tiers.');
for (const [url, image] of [
  ['https://dc16.shop/', 'project-dc16.webp'],
  ['https://movesmart-ecru.vercel.app/', 'project-movesmart.webp'],
  ['https://fidali.vercel.app/', 'project-fidali.webp'],
  ['https://white-aura.vercel.app/', 'project-white-aura.webp'],
]) {
  assert.ok(homepage.includes(`href="${url}"`) && homepage.includes(`src="/images/${image}"`), `Sélection de l'accueil incohérente : ${url}`);
}
assert.match(socialPortfolio, /<meta name="robots" content="noindex,follow"/);
assert.equal([...socialPortfolio.matchAll(/class="pf-project"/g)].length, 0, 'Ne pas fabriquer de projets social media.');
assert.ok(socialPortfolio.includes('href="/portfolio-sites-web-algerie.html"'));
assert.ok(read('creation-contenu-algerie.html').includes(`href="/${socialPortfolioRoute}"`));
assert.ok(socialPortfolio.includes('https://www.instagram.com/ivision_agency/'));
assert.ok(socialPortfolio.includes('https://web.facebook.com/agencyivision'));
assert.ok(socialPortfolio.includes('https://www.tiktok.com/@ivisionagency1'));
const addedVideoIds = [
  '1xs1u7YaUMqrtLxdnnz9N-sUnH1U3eC6p',
  '1hLdRrKt3u7QeYoDZNiHGBg_jvzxZz4dp',
  '1HI_Lbwqmj0e0JjnOYtG-W561tOmHO50o',
  '1nRXCYj4S2bq7IBQU3fgbBbPcb6Dt9sl7',
  '17QmxM3SmEG-MFQLtYJCOgvRG5Rf4yw7A',
  '1GU7q0BuDfTVu0eq9vYHN6QaUjxDPMC94',
  '1jc0o0qWXAi4BE3CapU8EqI3Qrf883vmA',
  '1toGsrYWxHU-xYx_t62ZziUYUI1ifWfyX',
  '1RhHTfzNqSudLJge4SG562IpZ9WD6MtIV',
  '14d5uEG_xY1Ugc-LCwE_6gbbfAuUEm_6I',
  '1I6Zr4-zI_mrIKWeCKTmhgT45N5H8p_rQ',
  '1XbZefw9k6-aMxKE_kW2xdbx1aUMOxW-n',
];
const socialVideoIds = [...socialPortfolio.matchAll(/data-drive-video="([^"]+)"/g)].map(([, id]) => id);
assert.equal(socialVideoIds.length, 28, 'Le portfolio doit afficher les 28 vidéos disponibles.');
assert.equal(new Set(socialVideoIds).size, socialVideoIds.length, 'Ne pas dupliquer une vidéo du portfolio.');
for (const id of addedVideoIds) {
  assert.equal(socialVideoIds.filter((videoId) => videoId === id).length, 1, `Vidéo Drive absente ou dupliquée : ${id}`);
  assert.ok(socialPortfolio.includes(`href="https://drive.google.com/file/d/${id}/view"`), `Lien de lecture manquant : ${id}`);
  assert.ok(socialPortfolio.includes(`src="https://drive.google.com/thumbnail?id=${id}&amp;sz=w800"`), `Miniature manquante : ${id}`);
}
assert.ok(socialPortfolio.includes('href="https://drive.google.com/file/d/17iQa3ULs-cmZ5rknPp0fijO8wzQR0HnI/view"'), 'La vidéo Benazouz existante ne doit pas être dupliquée.');
assert.match(socialPortfolio, /Tout voir \(52\)/);
assert.match(socialPortfolio, /Vidéos &amp; Reels 9:16 \(28\)/);
assert.match(socialPortfolio, /01 \/ 52/);
const pageUi = read('seo/page-ui.js');
assert.ok(pageUi.includes('عرض الكل (52)') && pageUi.includes('فيديوهات وReels 9:16 (28)'), 'Les compteurs du portfolio doivent être à jour en arabe.');

const guideRoute = 'choisir-seo-google-ads-meta-algerie.html';
const guideUrl = `${base}/${guideRoute}`;
const guide = read(guideRoute);
assert.match(guide, /<html lang="fr-DZ">/);
assert.match(guide, /<main id="contenu">/);
assert.equal([...guide.matchAll(/<h1\b/g)].length, 1, 'Un seul H1 attendu pour le guide.');
assert.ok(guide.includes(`<link rel="canonical" href="${guideUrl}"`));
assert.ok(guide.includes(`<meta property="og:url" content="${guideUrl}"`));
assert.ok(guide.includes('href="/seo/landing.css"'));
assert.ok(homepage.includes(`href="/${guideRoute}"`), 'Le guide doit être lié depuis l’accueil pré-rendu.');
assert.ok(read(routes[0]).includes(`href="/${guideRoute}"`), 'Le guide doit être lié depuis la page marketing.');
assert.ok(read(routes[2]).includes(`href="/${guideRoute}"`), 'Le guide doit être lié depuis la page Ads.');
assert.doesNotMatch(guide, /<meta name="robots" content="noindex/i);
assert.doesNotMatch(guide, /première place garantie|résultats garantis|"(aggregateRating|review|addressLocality)"/i);
for (const route of routes) assert.ok(guide.includes(`href="/${route}"`), `Lien de service manquant dans le guide : ${route}`);
for (const [, asset] of guide.matchAll(/(?:src|href)="(\/(?:seo\/|images\/|favicon)[^"]+)"/g)) {
  assert.ok(existsSync(path.join(dist, asset.slice(1))), `Asset introuvable : ${asset} (guide)`);
}
const guideTitle = guide.match(/<title>([^<]+)<\/title>/)?.[1];
const guideDescription = guide.match(/<meta name="description" content="([^"]+)"/)?.[1];
assert.ok(guideTitle && guideDescription && !titles.has(guideTitle) && !descriptions.has(guideDescription), 'Métadonnées uniques requises pour le guide.');
const guideSchemas = [...guide.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
assert.equal(guideSchemas.length, 1, 'Un seul JSON-LD pour le guide.');
const guideGraph = JSON.parse(guideSchemas[0][1])['@graph'];
assert.equal(guideGraph.find((item) => item['@type'] === 'WebPage')?.url, guideUrl);
assert.equal(guideGraph.find((item) => item['@type'] === 'BreadcrumbList')?.itemListElement.at(-1)?.item, guideUrl);

const blogSlugs = ['strategie-marketing-digital-algerie', 'creation-contenu-reseaux-sociaux-algerie', 'budget-publicite-meta-google-ads-algerie', 'seo-site-web-algerie-mots-cles'];
const blogIndex = read('blog/index.html');
assert.ok(homepage.includes('href="/blog/"'), 'Lien vers le nouveau blog manquant.');
for (const slug of blogSlugs) {
  const route = `blog/${slug}.html`;
  const html = read(route);
  const url = `${base}/${route}`;
  assert.ok(blogIndex.includes(`href="/${route}"`), `Article non lié : ${route}`);
  assert.ok(html.includes(`<link rel="canonical" href="${url}"`));
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(schema['@type'], 'BlogPosting');
  assert.equal(schema.mainEntityOfPage, url);
  assert.match(html, /Exemple fictif|exemple fictif/, `Les calculs doivent être identifiés comme exemples : ${route}`);
  for (const [, image] of html.matchAll(/src="(\/images\/[^"]+)"/g)) assert.ok(existsSync(path.join(dist, image.slice(1))));
}

const listedUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const landingUrl = `${base}/landing-site-web-algerie.html`;
assert.ok(existsSync(path.join(dist, 'landing-site-web-algerie.html')), 'Landing page site web absente du build.');
assert.deepEqual(listedUrls, [`${base}/`, ...routes.map((route) => `${base}/${route}`), oneOfferUrl, landingUrl, webPortfolioUrl, guideUrl, `${base}/blog/`, ...blogSlugs.map((slug) => `${base}/blog/${slug}.html`)]);
assert.ok(!listedUrls.includes(socialPortfolioUrl), 'Le portfolio social non finalisé ne doit pas figurer au sitemap.');
assert.ok(listedUrls.every((url) => !url.includes('#')), 'Ne pas lister les routes à fragment dans le sitemap.');
assert.ok(listedUrls.every((url) => existsSync(path.join(dist, new URL(url).pathname))), 'Chaque URL du sitemap doit avoir un fichier servi.');

for (const [source, html] of [
  ['index.html', homepage],
  ...routes.map((route) => [route, read(route)]),
  [oneOfferRoute, oneOffer],
  [webPortfolioRoute, webPortfolio],
  [socialPortfolioRoute, socialPortfolio],
  [guideRoute, guide],
]) {
  for (const [, target] of html.matchAll(/href="\/([^"#?]+\.html)(?:[?#][^"]*)?"/g)) {
    assert.ok(existsSync(path.join(dist, target)), `Lien interne introuvable : ${source} → /${target}`);
  }
}

console.log(`SEO : accueil, ${routes.length + 1} pages de service, guide et portfolio web vérifiés ; portfolio social en brouillon non indexé.`);
