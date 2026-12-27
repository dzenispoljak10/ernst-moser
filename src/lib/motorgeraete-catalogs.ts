/**
 * Motorgerätecenter-Katalog für 10 Marken.
 *
 *   Ambrogio · Erco · Kaaz · Makita · Nilfisk · Stiga · Swardman
 *   + Pudu Robotics (eigene Produkte) · Segway/Navimow · Stihl (kategorisiert)
 *
 * Anfragen für ALLE Motorgerätecenter-Marken → Adrian Moser.
 *
 * Für Marken mit existierenden Sanity-Produkten kommt eine einfache
 * Brand-Homepage-Map zum Einsatz (alle Produkte zeigen dann auf die
 * Hersteller-Homepage). Für Pudu/Segway/Stihl gibt es vollständige
 * Brand-Catalogs mit Pro-Produkt-URLs.
 */

import { Truck, Gauge, Zap, Package, Settings, Recycle, Wrench, Bot, Trees, Snowflake, Battery, Layers, Hammer } from 'lucide-react'
import type { CarouselSlide } from './piaggio-carousel'
import type { KommunalBrand, KommunalProduct } from './kommunal-catalogs'

// ─── Brand-Homepages ─────────────────────────────────────────────────────────
// Für „minimal-work"-Marken: Brand-Homepage als Fallback-externalUrl + Label
const BRAND_HOMEPAGES: Record<string, { homepage: string; label: string; brandName: string }> = {
  ambrogio: { homepage: 'https://www.ambrogiorobot.com/de', label: 'Bei Ambrogio ansehen', brandName: 'Ambrogio' },
  erco: { homepage: 'https://www.tamag.ch/MARKEN/Erco/', label: 'Bei TAM AG ansehen', brandName: 'ERCO' },
  pramac: { homepage: 'https://www.pramac.com/de_DE/product-category?folder=3', label: 'Bei Pramac ansehen', brandName: 'Pramac' },
  mowrator: { homepage: 'https://www.tamag.ch/MARKEN/Mowrator/', label: 'Bei TAM AG ansehen', brandName: 'Mowrator' },
  kaaz: { homepage: 'https://www.kaaz.com/', label: 'Bei Kaaz ansehen', brandName: 'Kaaz' },
  makita: { homepage: 'https://www.makita.ch/', label: 'Bei Makita ansehen', brandName: 'Makita' },
  nilfisk: { homepage: 'https://www.nilfisk.com/de-ch/', label: 'Bei Nilfisk ansehen', brandName: 'Nilfisk' },
  stiga: { homepage: 'https://www.stiga.com/ch/', label: 'Bei Stiga ansehen', brandName: 'Stiga' },
  swardman: { homepage: 'https://www.swardman.com/', label: 'Bei Swardman ansehen', brandName: 'Swardman' },
}

// ─── Volle Marken (Pudu, Segway, Stihl) ──────────────────────────────────────

const PUDU: KommunalBrand = {
  brandSlug: 'pudu-robotics',
  brandName: 'Pudu Robotics',
  externalCtaLabel: 'Bei Pudu ansehen',
  // homepageUrl bewusst NICHT gesetzt — Brand-Level-CTA wird ausgeblendet,
  // Hersteller-Link erscheint nur auf den Produkt-Detailseiten.
  carouselEyebrow: 'Pudu Robotics',
  carouselHeading: 'Reinigungs-, Service-, Transport- und Mähroboter',
  carouselAriaLabel: 'Pudu Roboter',
  sectionEyebrow: 'Pudu Robotics',
  sectionTitle: 'Alle Pudu-Roboter nach Einsatzbereich',
  sectionLead:
    'Pudu Robotics fertigt autonome Reinigungs-, Liefer-, Transport- und Mähroboter für Gewerbe, Gastronomie, Hotellerie, Pflege, Industrie und Grünflächen – KI-gestützt und einsatzbereit ab Tag 1.',
  products: [
    // Reinigungsroboter
    { slug: 'pudu-et1', category: 'Reinigungsroboter', title: 'ET1', shortDescription: 'Der PUDU ET1 ist ein kompakter KI-Scheuersaugroboter, der kehrt, scheuert, saugt und Staub wischt und dabei bis zu 720 m²/h reinigt.', longDescription: ['Der PUDU ET1 ist ein kompakter KI-Scheuersaugroboter, der kehrt, scheuert, saugt und Staub wischt und dabei bis zu 720 m²/h reinigt. Dank 50 cm Mindestdurchfahrtsbreite und 60 cm Höhe erreicht er auch enge Bereiche, sein Walzenmopp reinigt sich während des Scheuerns laufend selbst.'], image: '/images/products/pudu-et1/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/et1' },
    { slug: 'pudu-cc1-pro', category: 'Reinigungsroboter', title: 'CC1 Pro', shortDescription: 'Der PUDU CC1 Pro ist ein 4-in-1-Reinigungsroboter mit KI, der kehrt, scheuert, Teppiche saugt und Staub wischt.', longDescription: ['Der PUDU CC1 Pro ist ein 4-in-1-Reinigungsroboter mit KI, der kehrt, scheuert, Teppiche saugt und Staub wischt. Eine KI-Kamera an der Rückseite prüft das Reinigungsergebnis in Echtzeit und löst bei verbliebenen Flecken eine Nachreinigung aus.'], image: '/images/products/pudu-cc1-pro/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/cc1-pro' },
    { slug: 'pudu-cc1-pro-disc', category: 'Reinigungsroboter', title: 'CC1 Pro Disc', shortDescription: 'Der PUDU CC1 Pro Disc ist ein KI-Scheuersaugroboter mit Doppel-Tellerbürsten und 25 kg Anpressdruck zum Scheuern und Polieren.', longDescription: ['Der PUDU CC1 Pro Disc ist ein KI-Scheuersaugroboter mit Doppel-Tellerbürsten und 25 kg Anpressdruck zum Scheuern und Polieren. Er reinigt 700–1000 m²/h vollflächig bzw. bis 3000 m²/h im Spot-Modus und lässt sich mit optionaler Workstation automatisch laden, befüllen und entleeren.'], image: '/images/products/pudu-cc1-pro-disc/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/cc1-pro-disc' },
    { slug: 'pudu-bg1-pro', category: 'Reinigungsroboter', title: 'BG1 Pro', shortDescription: 'Der PUDU BG1 Pro ist ein KI-Grossflächen-Scheuersaugroboter, der in einem Durchgang kehrt und scheuert und mit ausfahrbarem Seitenschrubbdeck auch Kanten reinigt.', longDescription: ['Der PUDU BG1 Pro ist ein KI-Grossflächen-Scheuersaugroboter, der in einem Durchgang kehrt und scheuert und mit ausfahrbarem Seitenschrubbdeck auch Kanten reinigt. Er schafft flächendeckend bis 2000 m²/h und arbeitet bis 7,5 Stunden pro Akkuladung.'], image: '/images/products/pudu-bg1-pro/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudu-bg1-series' },
    { slug: 'pudu-bg1', category: 'Reinigungsroboter', title: 'BG1', shortDescription: 'Der PUDU BG1 ist ein KI-Grossflächen-Scheuersaugroboter für Kehren und Scheuern in einem Durchgang, mit bis zu 2000 m²/h Flächenleistung und 75-Liter-Frischwassertank.', longDescription: ['Der PUDU BG1 ist ein KI-Grossflächen-Scheuersaugroboter für Kehren und Scheuern in einem Durchgang, mit bis zu 2000 m²/h Flächenleistung und 75-Liter-Frischwassertank.'], image: '/images/products/pudu-bg1/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudu-bg1-series' },
    { slug: 'pudu-mt1-max', category: 'Reinigungsroboter', title: 'MT1 Max', shortDescription: 'Der PUDU MT1 Max ist ein KI-Kehrroboter mit 3D-Wahrnehmung für grosse Flächen bis 2200 m²/h (Spot bis 7000 m²/h) und einem 35-Liter-Abfallbehälter.', longDescription: ['Der PUDU MT1 Max ist ein KI-Kehrroboter mit 3D-Wahrnehmung für grosse Flächen bis 2200 m²/h (Spot bis 7000 m²/h) und einem 35-Liter-Abfallbehälter.'], image: '/images/products/pudu-mt1-max/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/mt1-max' },
    { slug: 'pudu-mt1-vac', category: 'Reinigungsroboter', title: 'MT1 Vac', shortDescription: 'Der PUDU MT1 Vac ist ein KI-Kehr- und Saugroboter mit Staubwischfunktion, H11-Filtration (optional H13) und bis zu 1400 m²/h Reinigungsleistung.', longDescription: ['Der PUDU MT1 Vac ist ein KI-Kehr- und Saugroboter mit Staubwischfunktion, H11-Filtration (optional H13) und bis zu 1400 m²/h Reinigungsleistung.'], image: '/images/products/pudu-mt1-vac/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/mt1-vac' },
    { slug: 'pudu-mt1', category: 'Reinigungsroboter', title: 'MT1', shortDescription: 'Der PUDU MT1 ist ein KI-Kehrroboter mit Abfallerkennung, der bis zu 1800 m²/h reinigt und einen 35-Liter-Abfallbehälter besitzt.', longDescription: ['Der PUDU MT1 ist ein KI-Kehrroboter mit Abfallerkennung, der bis zu 1800 m²/h reinigt und einen 35-Liter-Abfallbehälter besitzt.'], image: '/images/products/pudu-mt1/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/mt1' },
    { slug: 'pudu-sh1', category: 'Reinigungsroboter', title: 'SH1', shortDescription: 'Der PUDU SH1 ist ein handgeführter, intelligenter Scheuersauger mit Touchscreen und messbarer Reinigung; er schafft 1100–1600 m²/h bei 44 cm Arbeitsbreite.', longDescription: ['Der PUDU SH1 ist ein handgeführter, intelligenter Scheuersauger mit Touchscreen und messbarer Reinigung; er schafft 1100–1600 m²/h bei 44 cm Arbeitsbreite.'], image: '/images/products/pudu-sh1/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/sh' },
    // Serviceroboter
    { slug: 'pudu-flashbot', category: 'Serviceroboter', title: 'FlashBot Max', shortDescription: 'Der FlashBot Max ist Pudus Lieferroboter für Gebäude: Er unterstützt die Aufzugssteuerung, liefert dank VSLAM+ auch halb im Freien und bietet 2–4 einstellbare Fächer mit 10 kg Nutzlast pro Ebene sowie 9 Stunden Laufzeit.', longDescription: ['Der FlashBot Max ist Pudus Lieferroboter für Gebäude: Er unterstützt die Aufzugssteuerung, liefert dank VSLAM+ auch halb im Freien und bietet 2–4 einstellbare Fächer mit 10 kg Nutzlast pro Ebene sowie 9 Stunden Laufzeit.'], image: '/images/products/pudu-flashbot/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/flashbot-new' },
    { slug: 'pudu-bellabot-pro', category: 'Serviceroboter', title: 'BellaBot Pro', shortDescription: 'Der BellaBot Pro ist Pudus Premium-Liefer- und Werberoboter mit KI-Sprachsteuerung, bis 40 kg Nutzlast und einem 18,5-Zoll-Display für individuelle Werbung.', longDescription: ['Der BellaBot Pro ist Pudus Premium-Liefer- und Werberoboter mit KI-Sprachsteuerung, bis 40 kg Nutzlast und einem 18,5-Zoll-Display für individuelle Werbung.'], image: '/images/products/pudu-bellabot-pro/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/bellabotpro' },
    { slug: 'pudu-kettybot-pro', category: 'Serviceroboter', alsoIn: ['Marketingroboter'], title: 'KettyBot Pro', shortDescription: 'Der KettyBot Pro verbindet Lieferung und Werbung: Mit 18,5-Zoll-Werbedisplay, mehreren Liefermodi und intelligenter Tabletterkennung kommt er schon durch 52 cm schmale Durchgänge.', longDescription: ['Der KettyBot Pro verbindet Lieferung und Werbung: Mit 18,5-Zoll-Werbedisplay, mehreren Liefermodi und intelligenter Tabletterkennung kommt er schon durch 52 cm schmale Durchgänge.'], image: '/images/products/pudu-kettybot-pro/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/kettybot_pro' },
    { slug: 'pudu-pudubot2', category: 'Serviceroboter', title: 'PuduBot 2', shortDescription: 'Der PuduBot 2 ist ein universeller Lieferroboter mit markerloser Inbetriebnahme, 3 bis 7 Tabletts und bis 40 kg Traglast.', longDescription: ['Der PuduBot 2 ist ein universeller Lieferroboter mit markerloser Inbetriebnahme, 3 bis 7 Tabletts und bis 40 kg Traglast.'], image: '/images/products/pudu-pudubot2/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudubot2' },
    // Transportroboter
    { slug: 'pudu-mp2000', category: 'Transportroboter', title: 'MP2000', shortDescription: 'Der PUDU MP2000 ist ein KI-gesteuerter Palettenroboter mit bis zu 2000 kg Traglast und 200 mm Hubhöhe.', longDescription: ['Der PUDU MP2000 ist ein KI-gesteuerter Palettenroboter mit bis zu 2000 kg Traglast und 200 mm Hubhöhe. Er navigiert per 3D-LiDAR und VSLAM und arbeitet bis 12 Stunden (unbeladen) pro Ladung.'], image: '/images/products/pudu-mp2000/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/mp2000' },
    { slug: 'pudu-t600', category: 'Transportroboter', title: 'T600', shortDescription: 'Der PUDU T600 ist ein Industrie-Lieferroboter für bis 600 kg Last mit VSLAM- und LiDAR-Navigation, 12 Stunden Laufzeit und Unterstützung des VDA5050-Protokolls.', longDescription: ['Der PUDU T600 ist ein Industrie-Lieferroboter für bis 600 kg Last mit VSLAM- und LiDAR-Navigation, 12 Stunden Laufzeit und Unterstützung des VDA5050-Protokolls.'], image: '/images/products/pudu-t600/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudut600' },
    { slug: 'pudu-t600-underride', category: 'Transportroboter', title: 'T600 Underride', shortDescription: 'Der PUDU T600 Underride ist eine flache, nur 255 mm hohe Unterfahr-Lieferplattform mit 60 mm Hubhöhe und bis 600 kg Traglast.', longDescription: ['Der PUDU T600 Underride ist eine flache, nur 255 mm hohe Unterfahr-Lieferplattform mit 60 mm Hubhöhe und bis 600 kg Traglast. Laufzeit bis 12 Stunden, Laden auf 90 % in 2 Stunden.'], image: '/images/products/pudu-t600-underride/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudut600' },
    { slug: 'pudu-t300', category: 'Transportroboter', title: 'T300', shortDescription: 'Der PUDU T300 ist ein Industrie-Lieferroboter für bis 300 kg Last, der schon durch 60 cm schmale Gänge fährt.', longDescription: ['Der PUDU T300 ist ein Industrie-Lieferroboter für bis 300 kg Last, der schon durch 60 cm schmale Gänge fährt. Er entspricht der Norm ISO 3691-4 und läuft bis 12 Stunden (ohne Last).'], image: '/images/products/pudu-t300/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudut300' },
    // Mähroboter
    { slug: 'pudu-gt3', category: 'Mähroboter', title: 'GT3', shortDescription: 'Der PUDU GT3 ist ein kompakter, autonomer Mähroboter für Gewerbeflächen, der in einem Durchgang mäht und Schnittgut, Laub und leichte Abfälle aufsammelt; im Strassenmodus kehrt er befestigte Flächen.', longDescription: ['Der PUDU GT3 ist ein kompakter, autonomer Mähroboter für Gewerbeflächen, der in einem Durchgang mäht und Schnittgut, Laub und leichte Abfälle aufsammelt; im Strassenmodus kehrt er befestigte Flächen. Mit 914 mm Schnittbreite schafft er bis 20\'000 m² pro Akkuladung.'], image: '/images/products/pudu-gt3/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudu-gt3' },
    { slug: 'pudu-gt5', category: 'Mähroboter', title: 'GT5', shortDescription: 'Der PUDU GT5 ist ein autonomer gewerblicher Mähroboter mit 1,52 m breitem Rotationsmähwerk und Grasaufnahme, der bis 8000 m²/h mäht.', longDescription: ['Der PUDU GT5 ist ein autonomer gewerblicher Mähroboter mit 1,52 m breitem Rotationsmähwerk und Grasaufnahme, der bis 8000 m²/h mäht. Er entleert seinen Behälter selbstständig und deckt bis 65\'000 m² pro Akkuladung ab.'], image: '/images/products/pudu-gt5/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudu-gt5' },
    { slug: 'pudu-gt7', category: 'Mähroboter', title: 'GT7', shortDescription: 'Der PUDU GT7 ist ein autonomer Präzisions-Spindelmäher mit 1575 mm breitem Dreifach-Mähwerk und Schnitthöhen von 8–50 mm, ideal für Sportrasen.', longDescription: ['Der PUDU GT7 ist ein autonomer Präzisions-Spindelmäher mit 1575 mm breitem Dreifach-Mähwerk und Schnitthöhen von 8–50 mm, ideal für Sportrasen. Dank RTK-Positionierung (±2,5 cm) mäht er exakte Streifenmuster und deckt bis 70\'000 m² pro Akkuladung ab.'], image: '/images/products/pudu-gt7/main.webp', sourceImageUrl: '', externalUrl: 'https://www.pudurobotics.com/de/products/pudu-gt7' },
    { slug: 'pudu-tomo-s', category: 'Mähroboter', title: 'TOMO S-Serie', shortDescription: 'Die PUDU TOMO S-Serie umfasst Mähroboter für Privatgärten von 1500 bis 5000 m², die ihre Rotationsmesser an der Ladestation selbst schärfen.', longDescription: ['Die PUDU TOMO S-Serie umfasst Mähroboter für Privatgärten von 1500 bis 5000 m², die ihre Rotationsmesser an der Ladestation selbst schärfen. Allradantrieb meistert Steigungen bis 45°, die Navigation mit LiDAR, KI-Kamera und Netzwerk-RTK kommt ohne Begrenzungsdraht aus; Marktstart ist für Frühjahr 2027 angekündigt.'], image: '/images/products/pudu-tomo-s/main.webp', sourceImageUrl: '', externalUrl: 'https://www.puduhome.com/en-eu' },
  ],
}

const SEGWAY: KommunalBrand = {
  brandSlug: 'segway',
  brandName: 'Segway Navimow',
  externalCtaLabel: 'Im Shop ansehen',
  // homepageUrl bewusst NICHT gesetzt — Brand-Level-CTA nur auf Detail-Seiten
  carouselEyebrow: 'Segway Navimow',
  carouselHeading: 'Mähroboter der nächsten Generation',
  carouselAriaLabel: 'Segway Navimow Modelle',
  sectionEyebrow: 'Segway Navimow',
  sectionTitle: 'Navimow Mähroboter – das ganze Sortiment',
  sectionLead:
    'Segway Navimow ist die nächste Generation Mähroboter — drahtlos, app-gesteuert und präzise. Von der kompakten I-Serie über die H- und X-Modelle bis zu den Terranox-Profimaschinen für jede Gartengrösse das passende Modell.',
  products: [
    { slug: "segway-navimow-i108e", category: "I-Serie", title: "Navimow i108E", shortDescription: "Kompakter Einsteiger-Mähroboter mit RTK-Satellitennavigation – drahtlos, leise und per App gesteuert für Gärten bis 800 m².", longDescription: ["Kompakter Einsteiger-Mähroboter mit RTK-Satellitennavigation – drahtlos, leise und per App gesteuert für Gärten bis 800 m²."], image: '/images/products/segway-navimow-i108e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-i108e-maehroboter-rasenroboter/" },
    { slug: "segway-navimow-i210e", category: "I-Serie", title: "Navimow i210E AWD", shortDescription: "Allrad-Mähroboter (AWD) mit RTK-Navigation für sicheres, kabelloses Mähen – auch an Steigungen.", longDescription: ["Allrad-Mähroboter (AWD) mit RTK-Navigation für sicheres, kabelloses Mähen – auch an Steigungen."], image: '/images/products/segway-navimow-i210e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-i210e-awd-n-rtk-maehroboter/" },
    { slug: "segway-navimow-h206e", category: "H-Serie", title: "Navimow H206E", shortDescription: "Mähroboter mit LiDAR- und RTK-Navigation für zuverlässiges, drahtloses Mähen ohne Begrenzungskabel.", longDescription: ["Mähroboter mit LiDAR- und RTK-Navigation für zuverlässiges, drahtloses Mähen ohne Begrenzungskabel."], image: '/images/products/segway-navimow-h206e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-h206e-lidar-n-rtk-maehroboter/" },
    { slug: "segway-navimow-h210e", category: "H-Serie", title: "Navimow H210E", shortDescription: "Mähroboter mit LiDAR- und RTK-Navigation für präzise, kabellose Rasenpflege.", longDescription: ["Mähroboter mit LiDAR- und RTK-Navigation für präzise, kabellose Rasenpflege."], image: '/images/products/segway-navimow-h210e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-h210e-lidar-n-rtk-maehroboter/" },
    { slug: "segway-navimow-h215e", category: "H-Serie", title: "Navimow H215E", shortDescription: "Leistungsstarker Mähroboter mit LiDAR- und RTK-Navigation für grössere Flächen.", longDescription: ["Leistungsstarker Mähroboter mit LiDAR- und RTK-Navigation für grössere Flächen."], image: '/images/products/segway-navimow-h215e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-h215e-lidar-n-rtk-maehroboter/" },
    { slug: "segway-navimow-h230e", category: "H-Serie", title: "Navimow H230E", shortDescription: "Top-Modell der H-Serie mit LiDAR- und RTK-Navigation für anspruchsvolle Gärten.", longDescription: ["Top-Modell der H-Serie mit LiDAR- und RTK-Navigation für anspruchsvolle Gärten."], image: '/images/products/segway-navimow-h230e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-h230e-lidar-n-rtk-maehroboter/" },
    { slug: "segway-navimow-x315e", category: "X3-Serie", title: "Navimow X315E", shortDescription: "Kabelloser Mähroboter mit GPS, 4G und VisionFence-2.0-Kamera-Hinderniserkennung für Flächen bis 1.500 m².", longDescription: ["Kabelloser Mähroboter mit GPS, 4G und VisionFence-2.0-Kamera-Hinderniserkennung für Flächen bis 1.500 m²."], image: '/images/products/segway-navimow-x315e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x315e-kabelloser-maehroboter-1500m2-inkl-gps-wifi-4g-visionfence-2-0/" },
    { slug: "segway-navimow-x330e", category: "X3-Serie", title: "Navimow X330E", shortDescription: "Kabelloser Mähroboter mit GPS, 4G und VisionFence 2.0 für Flächen bis 3.000 m².", longDescription: ["Kabelloser Mähroboter mit GPS, 4G und VisionFence 2.0 für Flächen bis 3.000 m²."], image: '/images/products/segway-navimow-x330e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x330e-kabelloser-maehroboter-3000m2-inkl-gps-wifi-4g-visionfence-2-0/" },
    { slug: "segway-navimow-x350e", category: "X3-Serie", title: "Navimow X350E", shortDescription: "Kabelloser Mähroboter mit GPS, 4G und VisionFence 2.0 für Flächen bis 5.000 m².", longDescription: ["Kabelloser Mähroboter mit GPS, 4G und VisionFence 2.0 für Flächen bis 5.000 m²."], image: '/images/products/segway-navimow-x350e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x350e-kabelloser-maehroboter-5000m2-inkl-gps-wifi-4g-visionfence-2-0/" },
    { slug: "segway-navimow-x390e", category: "X3-Serie", title: "Navimow X390E", shortDescription: "Profi-Mähroboter mit GPS, 4G und VisionFence 2.0 für grosse Flächen bis 10.000 m².", longDescription: ["Profi-Mähroboter mit GPS, 4G und VisionFence 2.0 für grosse Flächen bis 10.000 m²."], image: '/images/products/segway-navimow-x390e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x390e-kabelloser-maehroboter-10000m2-inkl-gps-wifi-4g-visionfence-2-0/" },
    { slug: "segway-navimow-x420e", category: "X4-Serie", title: "Navimow X420E AWD", shortDescription: "AWD-Mähroboter mit Allradantrieb und VisionFence-Kamera für anspruchsvolles Gelände bis 2.000 m².", longDescription: ["AWD-Mähroboter mit Allradantrieb und VisionFence-Kamera für anspruchsvolles Gelände bis 2.000 m²."], image: '/images/products/segway-navimow-x420e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x420e-awd-kabelloser-maehroboter-bis-2000m2-mit-visionfence/" },
    { slug: "segway-navimow-x430e", category: "X4-Serie", title: "Navimow X430E AWD", shortDescription: "AWD-Mähroboter mit Allradantrieb und VisionFence für anspruchsvolles Gelände bis 3.000 m².", longDescription: ["AWD-Mähroboter mit Allradantrieb und VisionFence für anspruchsvolles Gelände bis 3.000 m²."], image: '/images/products/segway-navimow-x430e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x430e-awd-kabelloser-maehroboter-bis-3000m2-mit-visionfence/" },
    { slug: "segway-navimow-x450e", category: "X4-Serie", title: "Navimow X450E AWD", shortDescription: "AWD-Mähroboter mit Allradantrieb und VisionFence für anspruchsvolles Gelände bis 3.000 m².", longDescription: ["AWD-Mähroboter mit Allradantrieb und VisionFence für anspruchsvolles Gelände bis 3.000 m²."], image: '/images/products/segway-navimow-x450e/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-x450e-awd-kabelloser-maehroboter-bis-3000m2-mit-visionfence/" },
    { slug: "segway-navimow-terranox-cm120", category: "Terranox", title: "Navimow Terranox CM120 M1 AWD", shortDescription: "Profi-Mähroboter mit Allradantrieb und VisionFence für sehr grosse Flächen bis 12.000 m².", longDescription: ["Profi-Mähroboter mit Allradantrieb und VisionFence für sehr grosse Flächen bis 12.000 m²."], image: '/images/products/segway-navimow-terranox-cm120/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-terranox-cm120-m1-awd-kabelloser-maehroboter-bis-12000-m2-mit-visionfence/" },
    { slug: "segway-navimow-terranox-cm240", category: "Terranox", title: "Navimow Terranox CM240 M1 AWD", shortDescription: "Profi-Mähroboter mit Allradantrieb und VisionFence für sehr grosse Flächen bis 24.000 m².", longDescription: ["Profi-Mähroboter mit Allradantrieb und VisionFence für sehr grosse Flächen bis 24.000 m²."], image: '/images/products/segway-navimow-terranox-cm240/main.webp', sourceImageUrl: '', externalUrl: "https://shop.ernst-moser.ch/produkt/segway-navimow-terranox-cm240-m1-awd-kabelloser-maehroboter-bis-24000-m2-mit-visionfence/" },
  ],
}

const STIHL: KommunalBrand = {
  brandSlug: 'stihl',
  brandName: 'Stihl',
  externalCtaLabel: 'Bei Stihl ansehen',
  // homepageUrl bewusst NICHT gesetzt — Brand-Level-CTA nur auf Detail-Seiten
  carouselEyebrow: 'Stihl Programm',
  carouselHeading: 'Profi-Geräte für Wald, Garten und Gewerbe',
  carouselAriaLabel: 'Stihl Kategorien',
  sectionEyebrow: 'Stihl',
  sectionTitle: 'Stihl — sechs Profi-Kategorien',
  sectionLead:
    'Vom Kettensägen-Klassiker bis zum modernen Akkusystem AP — Stihl-Programm in sechs Kategorien für Forst, Garten und Gewerbe.',
  products: [
    { slug: 'stihl-kettensaegen', title: 'Kettensägen & Motorsägen', shortDescription: 'Stihl Kettensägen — vom kompakten Astsäger bis zur Profi-Motorsäge für Forst und Holzschlag.', longDescription: ['Stihl ist die Referenz im Kettensägen-Markt.', 'Vom kompakten Astsäger bis zur Profi-Motorsäge für Forst und Holzschlag.'], image: '/images/products/stihl-kettensaegen/main.webp', sourceImageUrl: 'https://www.stihl.ch/de/c/kettensaegen-motorsaegen-98176', externalUrl: 'https://www.stihl.ch/de/c/kettensaegen-motorsaegen-98176' },
    { slug: 'stihl-freischneider-trimmer', title: 'Freischneider & Trimmer', shortDescription: 'Motorsensen, Rasentrimmer und Freischneider für jedes Einsatzszenario — Benzin, Akku und Elektro.', longDescription: ['Stihl Motorsensen und Rasentrimmer für Privat und Profi.', 'Benzin-, Akku- und Elektromodelle für jedes Einsatzszenario.'], image: '/images/products/stihl-freischneider-trimmer/main.webp', sourceImageUrl: 'https://www.stihl.ch/de/c/rasentrimmer-motorsensen-freischneider-98236', externalUrl: 'https://www.stihl.ch/de/c/rasentrimmer-motorsensen-freischneider-98236' },
    { slug: 'stihl-heckenscheren', title: 'Heckenscheren', shortDescription: 'Heckenscheren und Heckenschneider — präziser Schnitt, ergonomischer Griff, leise im Akku-Betrieb.', longDescription: ['Stihl Heckenscheren bieten präzisen Schnitt und ergonomischen Griff.', 'Akku-Modelle für leisen, emissionsfreien Einsatz.'], image: '/images/products/stihl-heckenscheren/main.webp', sourceImageUrl: 'https://www.stihl.ch/de/c/heckenscheren-heckenschneider-98171', externalUrl: 'https://www.stihl.ch/de/c/heckenscheren-heckenschneider-98171' },
    { slug: 'stihl-laubblaeser', title: 'Laubbläser & Saughäcksler', shortDescription: 'Laubbläser, Blasgeräte und Saughäcksler für Garten- und Anlagen­pflege — vom kompakten Akku bis zum Profi-Rückentragegerät.', longDescription: ['Stihl Laubbläser und Saughäcksler für Garten- und Anlagenpflege.', 'Vom kompakten Akku bis zum Profi-Rückentragegerät.'], image: '/images/products/stihl-laubblaeser/main.webp', sourceImageUrl: 'https://www.stihl.ch/de/c/laubblaeser-blasgeraete-saughaecksler-97976', externalUrl: 'https://www.stihl.ch/de/c/laubblaeser-blasgeraete-saughaecksler-97976' },
    { slug: 'stihl-rasenmaeher', title: 'Rasenmäher', shortDescription: 'Stihl Rasenmäher — Akku, Benzin oder Elektro für jeden Garten und jede Rasenfläche.', longDescription: ['Stihl Rasenmäher mit Akku, Benzin oder Elektroantrieb.', 'Für jeden Garten die richtige Lösung — vom Hausgarten bis zum Park.'], image: '/images/products/stihl-rasenmaeher/main.webp', sourceImageUrl: 'https://www.stihl.ch/de/c/rasenmaeher-97983', externalUrl: 'https://www.stihl.ch/de/c/rasenmaeher-97983' },
    { slug: 'stihl-akkusystem-ap', title: 'Akkusystem AP & Akkugeräte', shortDescription: 'Profi-Akkusystem AP für 70+ Stihl-Geräte — emissionsfrei, leise und kompromisslos leistungsstark.', longDescription: ['Das Stihl AP-Akkusystem versorgt über 70 Profi-Geräte mit Energie.', 'Emissionsfrei, leise und kompromisslos leistungsstark — die Zukunft des Profi-Werkzeugs.'], image: '/images/products/stihl-akkusystem-ap/main.webp', sourceImageUrl: 'https://www.stihl.ch/de/professional/akku-loesungen', externalUrl: 'https://www.stihl.ch/de/professional/akku-loesungen' },
  ],
}

// ─── „Minimal-work"-Marken: Generisch via Sanity-Produkte ────────────────────
// Diese Brands haben bereits Produkte in Sanity. Wir definieren eine
// Brand-Hülle, die nur Brand-Level-Infos enthält. Die Karten werden
// dynamisch aus Sanity gerendert (Standard-Brand-Page-Flow).
//
// Hinweis: Für Produkt-Detail-Seiten wird in `getMotorgeraeteExternalUrl`
// die Brand-Homepage als Fallback ausgegeben (siehe Helpers).

const MINIMAL_BRAND_LIST: Array<{
  slug: string
  name: string
  homepage: string
  sectionTitle: string
  sectionLead: string
}> = [
  { slug: 'ambrogio', name: 'Ambrogio', homepage: 'https://www.ambrogiorobot.com/de', sectionTitle: 'Ambrogio Mähroboter', sectionLead: 'Italienische Mähroboter für jeden Garten — autonome Rasenpflege seit Jahrzehnten.' },
  { slug: 'erco', name: 'ERCO', homepage: 'https://www.tamag.ch/MARKEN/Erco/', sectionTitle: 'ERCO Laubsauger & Grossflächenbläser', sectionLead: 'Profi-Technik für Flächenreinigung und Grundstückspflege – seit 1990.' },
  { slug: 'kaaz', name: 'Kaaz', homepage: 'https://www.kaaz.co.jp/en/LM_Top.html', sectionTitle: 'Kaaz Profi-Rasenmäher', sectionLead: 'Japanische Profi-Rasenmäher mit Hochleistungs-Motoren — robust und langlebig.' },
  { slug: 'makita', name: 'Makita', homepage: 'https://www.makita.ch/', sectionTitle: 'Makita Akkusysteme', sectionLead: 'Das umfangreichste Akkusystem im Profi-Werkzeug — von 7,2 V bis 40 V max XGT.' },
  { slug: 'nilfisk', name: 'Nilfisk', homepage: 'https://www.nilfisk.com/de-ch/', sectionTitle: 'Nilfisk Reinigungstechnik', sectionLead: 'Industrielle Reinigungstechnik aus Dänemark — 120 Jahre Erfahrung in Sauberkeit.' },
  { slug: 'stiga', name: 'Stiga', homepage: 'https://www.stiga.com/int', sectionTitle: 'Stiga Garten- und Rasentechnik', sectionLead: 'Italienische Garten- und Rasentechnik — vom Akkumäher bis zum Spindelmäher.' },
  { slug: 'pramac', name: 'Pramac', homepage: 'https://www.pramac.com/de_DE/product-category?folder=3', sectionTitle: 'Pramac Stromerzeuger', sectionLead: 'Italienische Stromerzeuger seit 1966 – vom leisen Inverter bis zum Zapfwellen-Generator.' },
  { slug: 'mowrator', name: 'Mowrator', homepage: 'https://www.tamag.ch/MARKEN/Mowrator/', sectionTitle: 'Mowrator ferngesteuerte Mäher', sectionLead: 'Ferngesteuerte Akku-Rasenmäher – auch für Steilhänge bis 85 %.' },
  { slug: 'swardman', name: 'Swardman', homepage: 'https://www.swardman.com/', sectionTitle: 'Swardman Spindelmäher', sectionLead: 'Tschechische Spindelmäher für höchste Schnitt-Qualität auf Sport- und Zierrasen.' },
]

// ─── Brand-Map ───────────────────────────────────────────────────────────────

export const MOTORGERAETE_BRANDS: Record<string, KommunalBrand> = {
  'pudu-robotics': PUDU,
  segway: SEGWAY,
  stihl: STIHL,
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const PRODUCT_INDEX: Record<
  string,
  { brand: KommunalBrand; product: KommunalProduct }
> = {}
for (const brand of Object.values(MOTORGERAETE_BRANDS)) {
  for (const product of brand.products) {
    PRODUCT_INDEX[product.slug] = { brand, product }
  }
}

export function getMotorgeraeteBrand(brandSlug: string): KommunalBrand | null {
  return MOTORGERAETE_BRANDS[brandSlug] ?? null
}

export function getMotorgeraeteProduct(productSlug: string): {
  brand: KommunalBrand
  product: KommunalProduct
} | null {
  return PRODUCT_INDEX[productSlug] ?? null
}

/**
 * Wenn das Produkt Teil einer Pudu/Segway/Stihl-Detail-Definition ist,
 * gib die spezifische externalUrl zurück. Sonst (für Ambrogio/Kaaz/etc.)
 * fall back auf die Brand-Homepage anhand des Produkt-Slug-Präfixes.
 */
// Produkt-spezifische externe URLs für Minimal-Marken (Detail-Seite → richtige
// Kategorie auf der Hersteller-Website). Hat Vorrang vor dem Homepage-Fallback.
const MINIMAL_PRODUCT_URLS: Record<string, string> = {
  'nilfisk-bodenreinigungsgeraete': 'https://www.nilfisk.com/de-ch/professional/produkte/bodenreinigungsgerate/',
  'nilfisk-gewerbesauger': 'https://www.nilfisk.com/de-ch/professional/produkte/gewerbesauger/',
  'nilfisk-hochdruckreiniger': 'https://www.nilfisk.com/de-ch/professional/produkte/hochdruckreiniger/',
  'nilfisk-industriesauger': 'https://www.nilfisk.com/de-ch/professional/produkte/industriesauger/',
  'nilfisk-reinigungsgeraete': 'https://www.nilfisk.com/de-ch/professional/produkte/',
  'erco-es-643p': 'https://www.tamag.ch/ERCO-ES-643P-Akku-Laubsauger-fahrbar-powered-by-PELLENC/ES-643P',
  'erco-eb-9043p': 'https://www.tamag.ch/ERCO-EB-9043P-Akku-Grossflaechenblaeser-powered-by-PELLENC/EB-9043P',
  'erco-ewb-35p': 'https://www.tamag.ch/ERCO-Akku-Wildkrautbuerste-EWB-35P-powered-by-PELLENC/EWB-35P',
  'erco-es-622': 'https://www.tamag.ch/ERCO-Laubsauger-Honda-GP160/ES-622',
  'erco-es-641pia': 'https://www.tamag.ch/ERCO-Laubsauger-PIA-Honda-GX160-Holm-Version-ES-400/ES-641PIA',
  'erco-es-650pia': 'https://www.tamag.ch/ERCO-Laubsauger-PIA-Honda-GX160-mit-Rolling-Bag-System/ES-650PIA',
  'erco-es-660pia': 'https://www.tamag.ch/ERCO-Laubsauger-PIA-Hydrostat-Honda-GX160-mit-Rolling-Bag-System/ES-660PIA',
  'erco-lg-900ho': 'https://www.tamag.ch/ERCO-Laublader-Honda-GX390-13PS-4-Takt/LG-900HO-13',
  'erco-eb-9060': 'https://www.tamag.ch/ERCO-Grossflaechenblaeser-Honda-GX-160/EB-9060',
  'erco-eb-9013': 'https://www.tamag.ch/ERCO-Grossflaechenblaeser-Honda-GX-390/EB-9013',
  'erco-eb-9013a': 'https://www.tamag.ch/ERCO-Grossflaechenblaeser-Honda-GX-390-mit-Vorwaertsgang/EB-9013A',
  // Pramac (Baureihen-Seiten auf pramac.com)
  'pramac-p-inverter': 'https://www.pramac.com/de_DE/product-category?folder=69',
  'pramac-e-serie': 'https://www.pramac.com/de_DE/product-category?folder=66',
  'pramac-es-serie': 'https://www.pramac.com/de_DE/product-category?folder=67',
  'pramac-dx-serie': 'https://www.pramac.com/de_DE/product-category?folder=4189',
  'pramac-px-serie': 'https://www.pramac.com/de_DE/product-category?folder=72',
  'pramac-s-serie': 'https://www.pramac.com/de_DE/product-category?folder=74',
  'pramac-sp-serie': 'https://www.pramac.com/de_DE/product-category?folder=73',
  'pramac-wx-serie': 'https://www.pramac.com/de_DE/product-category?folder=253',
  'pramac-pmd-serie': 'https://www.pramac.com/de_DE/product-category?folder=254',
  'pramac-pmi-inverter': 'https://www.pramac.com/de_DE/product-category?folder=251',
  'pramac-esy-serie': 'https://www.pramac.com/de_DE/product-category?folder=3910',
  'pramac-epw-serie': 'https://www.pramac.com/de_DE/product-category?folder=401',
  'pramac-zapfwellen-tg': 'https://www.pramac.com/de_DE/product-category?folder=58',
  'pramac-schweissstromerzeuger': 'https://www.pramac.com/de_DE/product-category?folder=59',
  'pramac-hochdruckreiniger': 'https://www.pramac.com/de_DE/product-category?folder=60',
  'pramac-p-serie-vermietung': 'https://www.pramac.com/de_DE/product-category?folder=291',
  'mowrator-s1-2wd': 'https://www.tamag.ch/MOWRATOR-S1-2WD-Ferngesteuerter-Akku-Maeher-inkl.-Fangsack-und-12Ah-Akku/ZM-LMS121-2WD-12APRO',
  'mowrator-s1-4wd-breitrad': 'https://www.tamag.ch/MOWRATOR-S1-4WD-Ferngesteuerter-Akku-Maeher-inkl.-Breitrad-Edition-und-18Ah-Akku/ZM-LMS121-4WD-18A-CT',
  'makita-bohrschrauber-li-ion-integriert': 'https://www.makita.ch/produkte/li-ion-integriert.html',
  'makita-bohrschrauber-li-ion-72v': 'https://www.makita.ch/produkte/li-ion-72v.html',
  'makita-bohrschrauber-cxt-12v': 'https://www.makita.ch/produkte/cxt-li-ion-12v-max-108v.html',
  'makita-bohrschrauber-lxt-18v': 'https://www.makita.ch/produkte/lxt-li-ion-18v.html',
  'makita-bohrschrauber-xgt-40v': 'https://www.makita.ch/produkte/bohrschrauber-xgt-40v-max.html',
  'stiga-park': 'https://www.stiga.com/int/front-deck-lawn-mowers-park',
  // STIGA Pro – Grünflächenpflege (CH-Generalvertretung: Ad. Bachmann AG)
  'stiga-pro-epark-pro': 'https://www.stiga.com/de/2f6458701-st1-epark-pro.html',
  'stiga-pro-apx-pro': 'https://www.stiga.com/de/2r6119008-st1-apx-pro.html',
  'stiga-pro-epower-pro-akku': 'https://www.stiga.com/de/279000004-st1-epower-pro.html',
  'stiga-aufsitzmaeher': 'https://www.stiga.com/int/lawn-tractors-epower-pro',
  'stiga-rasenmaeher': 'https://www.stiga.com/int/lawn-mowers-fulcrum',
  'swardman-edwin': 'https://www.swardman.com/de/edwin-45-spindelmaeher/',
  'swardman-electra': 'https://www.swardman.com/de/electra2-45-spindelmaeher/',
}

// Dokumentations-PDFs als Sanity-CDN-Assets (ausgelagert aus /public, um das
// Vercel-Deployment schlank zu halten).
const MOTORGERAETE_DOC_URLS: Record<string, string> = {
  'pudu-bellabot-pro': 'https://cdn.sanity.io/files/owqsc1ph/production/2cdfe53daad00cedef84aa41abf163c8c69170f8.pdf',
  'pudu-bellabot': 'https://cdn.sanity.io/files/owqsc1ph/production/76806d25d0e300d8f2513a11e685a16cf09a6c00.pdf',
  'pudu-bg1-pro': 'https://cdn.sanity.io/files/owqsc1ph/production/ec435381077e4a93ceafa40cc16626b5ec7cf9ad.pdf',
  'pudu-bg1': 'https://cdn.sanity.io/files/owqsc1ph/production/ec435381077e4a93ceafa40cc16626b5ec7cf9ad.pdf',
  'pudu-cc1-pro': 'https://cdn.sanity.io/files/owqsc1ph/production/5f4475e3e4930d3bb785c47376bcebb1130f01fe.pdf',
  'pudu-cc1': 'https://cdn.sanity.io/files/owqsc1ph/production/176f317864dcf428fb152dedc1023ddef41f56e2.pdf',
  'pudu-kettybot-pro': 'https://cdn.sanity.io/files/owqsc1ph/production/846f31b0301360cff8eb017bef7be8ea9b19131a.pdf',
  'pudu-mt1-max': 'https://cdn.sanity.io/files/owqsc1ph/production/3c132919ca8bce9b8c103f99a0a3883b868d6f56.pdf',
  'pudu-mt1-vac': 'https://cdn.sanity.io/files/owqsc1ph/production/7b198c8a34fdcc34e54a6385e672e88c4842033c.pdf',
  'pudu-mt1': 'https://cdn.sanity.io/files/owqsc1ph/production/bf4079554c3902bc19287a12c2401e2238625db3.pdf',
  'pudu-pudubot2': 'https://cdn.sanity.io/files/owqsc1ph/production/645aaca464096311bbc6e2fef3cdcda4200f4a61.pdf',
  'pudu-sh1': 'https://cdn.sanity.io/files/owqsc1ph/production/49b608f325079c4f700099cddf11985ceadb4dd8.pdf',
  'pudu-swiftbot': 'https://cdn.sanity.io/files/owqsc1ph/production/3a0e02e68eddd2e924585f6324647e7018bb6694.pdf',
  'pudu-t300': 'https://cdn.sanity.io/files/owqsc1ph/production/8b85d0e6fa4e86ac1161525b98cc8d27f069f953.pdf',
  'pudu-t600': 'https://cdn.sanity.io/files/owqsc1ph/production/196641bd527f833ec2bb7e4f15071f0697a09a93.pdf',
}

export function getMotorgeraeteDokumentationUrl(productSlug: string): string | null {
  return MOTORGERAETE_DOC_URLS[productSlug] ?? null
}

// ─── Intercycle-Verlinkung (Ambrogio / Segway / Stiga) ───────────────────────
// Die Produkt-Detailseiten dieser Marken verlinken auf die Intercycle-Suche mit
// dem exakten Modellnamen → landet zielsicher beim richtigen Intercycle-Produkt.
const ic = (q: string) => `https://www.intercycle.com/de/search?q=${encodeURIComponent(q)}`
const INTERCYCLE_PRODUCT_URLS: Record<string, string> = {
  // Stiga
  'stiga-park': ic('Stiga Park'),
  'stiga-aufsitzmaeher': ic('Stiga Aufsitzmäher'),
  'stiga-rasenmaeher': ic('Stiga Rasenmäher'),
  // Ambrogio
  'ambrogio-innovative-technologie-fuer-perfekte-rasenpflege': ic('Ambrogio'),
  'ambrogio-smarte-funktionen-und-maximale-sicherheit': ic('Ambrogio'),
}

export function getMotorgeraeteExternalUrl(productSlug: string): string | null {
  // 0. Intercycle-Override (Ambrogio / Segway / Stiga)
  if (INTERCYCLE_PRODUCT_URLS[productSlug]) return INTERCYCLE_PRODUCT_URLS[productSlug]
  // 1. Volle Marken
  const ref = PRODUCT_INDEX[productSlug]
  if (ref) return ref.product.externalUrl ?? null
  // 2. Produkt-spezifische URL (Minimal-Marken)
  if (MINIMAL_PRODUCT_URLS[productSlug]) return MINIMAL_PRODUCT_URLS[productSlug]
  // 3. Minimal-Marken: Brand-Slug aus Produkt-Slug-Präfix → Homepage-Fallback
  for (const meta of MINIMAL_BRAND_LIST) {
    if (productSlug.startsWith(`${meta.slug}-`)) {
      return meta.homepage || null
    }
  }
  return null
}

export function getMotorgeraeteExternalLabel(productSlug: string): string | null {
  const ref = PRODUCT_INDEX[productSlug]
  if (ref) return ref.brand.externalCtaLabel
  // Marken ohne eigenen CH-Shop verlinken auf den Schweizer Importeur
  if (productSlug.startsWith('erco-') || productSlug.startsWith('mowrator-')) return 'Bei TAM AG ansehen'
  for (const meta of MINIMAL_BRAND_LIST) {
    if (productSlug.startsWith(`${meta.slug}-`)) return `Bei ${meta.name} ansehen`
  }
  return null
}

const MOTORGERAETE_CONTACT_EMAIL = 'raphael.maurer@ernst-moser.ch'

export function getMotorgeraeteAnfrageMailto(
  productSlug: string,
  productName: string,
): string | null {
  const ref = PRODUCT_INDEX[productSlug]
  let brandName: string | null = null
  if (ref) {
    brandName = ref.brand.brandName
  } else {
    for (const meta of MINIMAL_BRAND_LIST) {
      if (productSlug.startsWith(`${meta.slug}-`)) {
        brandName = meta.name
        break
      }
    }
  }
  if (!brandName) return null
  const trimmed = productName.startsWith(brandName)
    ? productName
    : `${brandName} ${productName}`
  const subject = `Anfrage ${trimmed}`
  return `mailto:${MOTORGERAETE_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
}

// ─── Karussell-Slides ────────────────────────────────────────────────────────

function makeSlide(
  brand: KommunalBrand,
  product: KommunalProduct,
  category: string,
  specs: CarouselSlide['specs'],
): CarouselSlide {
  return {
    slug: product.slug,
    category,
    title: product.title.replace(`${brand.brandName} `, ''),
    description: product.shortDescription,
    image: product.image,
    imageAlt: product.title,
    detailUrl: `/motorgeraetecenter/${brand.brandSlug}/${product.slug}`,
    specs,
  }
}

export const MOTORGERAETE_CAROUSEL_SLIDES: Record<string, CarouselSlide[]> = {
  'pudu-robotics': PUDU.products.map((p) => {
    const cat = p.title.replace('PUDU ', '').replace('Pudu ', '')
    return makeSlide(PUDU, p, cat, [
      { icon: Bot, value: 'KI', label: 'Autonome Navigation' },
      { icon: Settings, value: 'Service', label: 'Gastronomie & Logistik' },
      { icon: Battery, value: 'Profi-Akku', label: 'Lange Laufzeit' },
    ])
  }),
  segway: SEGWAY.products.map((p) => {
    return makeSlide(SEGWAY, p, p.title.replace('Navimow ', ''), [
      { icon: Bot, value: 'RTK-GPS', label: 'Ohne Begrenzungskabel' },
      { icon: Trees, value: 'Mähroboter', label: 'Vollautomatisch' },
      { icon: Battery, value: 'Akku-Technik', label: 'Lange Laufzeit' },
    ])
  }),
  stihl: STIHL.products.map((p) => {
    return makeSlide(STIHL, p, p.title.split(' ')[0], [
      { icon: Hammer, value: 'Profi-Klasse', label: 'Stihl-Qualität' },
      { icon: Zap, value: 'Akku-System', label: 'AP-Plattform' },
      { icon: Wrench, value: 'Service', label: 'Schweizer Vertrieb' },
    ])
  }),
}

// ─── Re-export für Komponenten ───────────────────────────────────────────────

export { MINIMAL_BRAND_LIST }
