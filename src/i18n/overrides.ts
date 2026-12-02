import type { DictionaryKey } from './dictionaries/en'

/**
 * Copy overrides applied on top of each locale dictionary.
 *
 * Marketing rule: never name the underlying speech or AI model on the site.
 * These keys replace the dictionary strings that did. Fold them back into the
 * dictionary files (and delete this file) the next time those files are edited.
 */
export const copyOverrides: Record<string, Partial<Record<DictionaryKey, string>>> = {
	en: {
		'features.capture.slab3.step3.desc': 'Local AI transcribes on-device in 25 languages. Add custom vocabulary and enable spoken corrections, punctuation, and filler cleanup.',
		'features.platform.meta.desc': 'Local speech recognition in 25 languages, built-in local AI, configurable shortcuts, recording rules, and permissions for your Mac.',
		'features.platform.subtitle': 'Local AI handles speech recognition and AI actions, right on your Mac. Configure shortcuts, meeting recording rules, and permissions.',
		'features.platform.slab1.desc': 'Local AI transcribes speech in 25 languages and handles AI actions, formatting, and summaries, all on your Mac. Speech languages and app interface languages are separate settings.',
		'features.platform.slab1.step1.title': 'Local AI, built in',
		'features.platform.slab1.step1.desc': 'Runs on your Mac — no API key, no cloud inference.',
	},
	fr: {
		'features.capture.slab3.step3.desc': 'L’IA locale transcrit sur l’appareil en 25 langues. Ajoutez du vocabulaire personnalisé et activez corrections vocales, ponctuation et suppression des hésitations.',
		'features.platform.meta.desc': 'Reconnaissance vocale locale en 25 langues, IA locale intégrée, raccourcis personnalisables, règles d’enregistrement et autorisations sur Mac.',
		'features.platform.subtitle': 'L’IA locale gère la reconnaissance vocale et les actions IA, directement sur votre Mac. Réglez les raccourcis, les règles d’enregistrement et les autorisations.',
		'features.platform.slab1.desc': 'L’IA locale transcrit en 25 langues et gère les actions IA, la mise en forme et les résumés, le tout sur votre Mac. Les langues de transcription et d’interface sont des réglages différents.',
		'features.platform.slab1.step1.title': 'IA locale intégrée',
		'features.platform.slab1.step1.desc': 'Tourne sur votre Mac — pas de clé API, pas d’inférence dans le cloud.',
	},
	es: {
		'features.capture.slab3.step3.desc': 'La IA local transcribe en el dispositivo en 25 idiomas. Añade vocabulario personalizado y activa correcciones habladas, puntuación y limpieza de muletillas.',
		'features.platform.meta.desc': 'Reconocimiento de voz local en 25 idiomas, IA local integrada, atajos configurables, reglas de grabación y permisos para Mac.',
		'features.platform.subtitle': 'La IA local reconoce la voz y gestiona las acciones de IA, directamente en tu Mac. Configura atajos, reglas de grabación y permisos.',
		'features.platform.slab1.desc': 'La IA local transcribe en 25 idiomas y gestiona acciones de IA, formato y resúmenes, todo en tu Mac. El idioma de voz y el de la interfaz son ajustes separados.',
		'features.platform.slab1.step1.title': 'IA local integrada',
		'features.platform.slab1.step1.desc': 'Funciona en tu Mac — sin clave de API, sin inferencia en la nube.',
	},
	de: {
		'features.capture.slab3.step3.desc': 'Lokale KI transkribiert auf dem Gerät in 25 Sprachen. Ergänzen Sie eigenes Vokabular und aktivieren Sie gesprochene Korrekturen, Satzzeichen und Füllwortbereinigung.',
		'features.platform.meta.desc': 'Lokale Spracherkennung in 25 Sprachen, integrierte lokale KI, konfigurierbare Tastenkürzel, Aufnahmeregeln und Berechtigungen für den Mac.',
		'features.platform.subtitle': 'Lokale KI übernimmt Spracherkennung und KI-Aktionen, direkt auf Ihrem Mac. Konfigurieren Sie Tastenkürzel, Aufnahmeregeln und Berechtigungen.',
		'features.platform.slab1.desc': 'Lokale KI transkribiert 25 Sprachen und übernimmt KI-Aktionen, Formatierung und Zusammenfassungen, alles auf Ihrem Mac. Sprach- und Oberflächensprachen sind getrennte Einstellungen.',
		'features.platform.slab1.step1.title': 'Integrierte lokale KI',
		'features.platform.slab1.step1.desc': 'Läuft auf Ihrem Mac — kein API-Schlüssel, keine Cloud-Inferenz.',
	},
	it: {
		'features.capture.slab3.step3.desc': 'L’IA locale trascrive sul dispositivo in 25 lingue. Aggiungi vocabolario personalizzato e attiva correzioni vocali, punteggiatura e rimozione degli intercalari.',
		'features.platform.meta.desc': 'Riconoscimento vocale locale in 25 lingue, IA locale integrata, scorciatoie configurabili, regole di registrazione e autorizzazioni sul Mac.',
		'features.platform.subtitle': 'L’IA locale gestisce riconoscimento vocale e azioni IA, direttamente sul Mac. Configura scorciatoie, regole di registrazione e autorizzazioni.',
		'features.platform.slab1.desc': 'L’IA locale trascrive in 25 lingue e gestisce azioni IA, formattazione e riepiloghi, tutto sul Mac. Le lingue vocali e dell’interfaccia sono impostazioni separate.',
		'features.platform.slab1.step1.title': 'IA locale integrata',
		'features.platform.slab1.step1.desc': 'Gira sul tuo Mac — nessuna chiave API, nessuna inferenza cloud.',
	},
	pt: {
		'features.capture.slab3.step3.desc': 'A IA local transcreve no dispositivo em 25 idiomas. Adicione vocabulário personalizado e ative correções faladas, pontuação e remoção de hesitações.',
		'features.platform.meta.desc': 'Reconhecimento de fala local em 25 idiomas, IA local integrada, atalhos configuráveis, regras de gravação e permissões no Mac.',
		'features.platform.subtitle': 'A IA local reconhece a fala e executa ações de IA, direto no seu Mac. Configure atalhos, regras de gravação e permissões.',
		'features.platform.slab1.desc': 'A IA local transcreve em 25 idiomas e executa ações de IA, formatação e resumos, tudo no seu Mac. Idiomas de fala e da interface são configurações separadas.',
		'features.platform.slab1.step1.title': 'IA local integrada',
		'features.platform.slab1.step1.desc': 'Roda no seu Mac — sem chave de API, sem inferência na nuvem.',
	},
	nl: {
		'features.capture.slab3.step3.desc': 'Lokale AI transcribeert op het apparaat in 25 talen. Voeg eigen woorden toe en schakel gesproken correcties, leestekens en het verwijderen van stopwoorden in.',
		'features.platform.meta.desc': 'Lokale spraakherkenning in 25 talen, ingebouwde lokale AI, instelbare sneltoetsen, opnameregels en machtigingen voor je Mac.',
		'features.platform.subtitle': 'Lokale AI verzorgt spraakherkenning en AI-acties, gewoon op je Mac. Stel sneltoetsen, opnameregels en machtigingen in.',
		'features.platform.slab1.desc': 'Lokale AI transcribeert 25 talen en verzorgt AI-acties, opmaak en samenvattingen, allemaal op je Mac. Spraaktalen en interfacetalen zijn aparte instellingen.',
		'features.platform.slab1.step1.title': 'Ingebouwde lokale AI',
		'features.platform.slab1.step1.desc': 'Draait op je Mac — geen API-sleutel, geen inferentie in de cloud.',
	},
	pl: {
		'features.capture.slab3.step3.desc': 'Lokalna AI transkrybuje na urządzeniu w 25 językach. Dodaj własne słownictwo i włącz korekty głosowe, interpunkcję oraz usuwanie wypełniaczy.',
		'features.platform.meta.desc': 'Lokalne rozpoznawanie mowy w 25 językach, wbudowana lokalna AI, konfigurowalne skróty, zasady nagrywania i uprawnienia na Macu.',
		'features.platform.subtitle': 'Lokalna AI rozpoznaje mowę i wykonuje działania AI, bezpośrednio na Macu. Ustaw skróty, zasady nagrywania i uprawnienia.',
		'features.platform.slab1.desc': 'Lokalna AI transkrybuje w 25 językach i obsługuje działania AI, formatowanie i podsumowania, wszystko na Macu. Języki mowy i interfejsu ustawia się osobno.',
		'features.platform.slab1.step1.title': 'Wbudowana lokalna AI',
		'features.platform.slab1.step1.desc': 'Działa na Twoim Macu — bez klucza API, bez wnioskowania w chmurze.',
	},
}
