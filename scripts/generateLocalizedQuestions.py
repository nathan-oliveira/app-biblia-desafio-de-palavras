import json
from pathlib import Path
import argostranslate.translate as translate

SOURCE_DIR = Path('src/data')
OUTPUT_ROOT = SOURCE_DIR / 'localized'
FILES = [
    'fases_001_150.json',
    'fases_151_300.json',
    'fases_301_600.json',
    'fases_601_900.json',
    'fases_extra.json',
]

pt_en = translate.get_translation_from_codes('pt', 'en')
pt_es = translate.get_translation_from_codes('pt', 'es')
en_fr = translate.get_translation_from_codes('en', 'fr')

if not pt_en or not pt_es or not en_fr:
    raise RuntimeError('Modelos Argos não disponíveis: necessário pt-en, pt-es e en-fr')


def tr(value, locale):
    if not isinstance(value, str) or not value:
        return value
    if locale == 'en':
        return pt_en.translate(value)
    if locale == 'es':
        return pt_es.translate(value)
    return en_fr.translate(pt_en.translate(value))


def translate_question(question, locale):
    return {
        **question,
        'categoria': tr(question['categoria'], locale),
        'pergunta': tr(question['pergunta'], locale),
        'alternativas': [tr(item, locale) for item in question['alternativas']],
        'referencia': tr(question['referencia'], locale),
        'curiosidade': tr(question['curiosidade'], locale),
    }


for locale in ('en', 'es', 'fr'):
    locale_dir = OUTPUT_ROOT / locale
    locale_dir.mkdir(parents=True, exist_ok=True)

    for filename in FILES:
        source_path = SOURCE_DIR / filename
        target_path = locale_dir / filename
        with source_path.open('r', encoding='utf-8') as source_file:
            source = json.load(source_file)

        translated = [translate_question(question, locale) for question in source]
        with target_path.open('w', encoding='utf-8') as target_file:
            json.dump(translated, target_file, ensure_ascii=False, indent=2)

        print(f'{locale} {filename}: {len(translated)} perguntas')

print('Tradução local concluída: en, es e fr.')
