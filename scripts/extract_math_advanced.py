from __future__ import annotations

import json
import re
from pathlib import Path

from docx import Document


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'Materi Soal New'
OUT = ROOT / 'src' / 'content' / 'mathAdvancedData.json'


def paragraphs(path: Path) -> list[str]:
    return [p.text.strip() for p in Document(path).paragraphs if p.text.strip()]


def package_key(label: str) -> str:
    return {'1': 'A', '2': 'B', '3': 'C', '4': 'MOTS', '5': 'HOTS'}[label]


def parse_participant(source: list[str]) -> dict[str, list[dict]]:
    packages: dict[str, list[dict]] = {key: [] for key in ('A', 'B', 'C', 'MOTS', 'HOTS')}
    current: str | None = None
    index = 0
    while index < len(source):
        package = re.match(r'Paket (\d+)\s+—', source[index])
        if package:
            current = package_key(package.group(1))
            index += 1
            continue
        question = re.match(r'(\d+)\.\s+(.*)', source[index])
        if not current or not question:
            index += 1
            continue
        number = int(question.group(1))
        text = [question.group(2)]
        options: list[dict[str, str]] = []
        index += 1
        while index < len(source):
            option = re.match(r'([A-E])\.\s+(.*)', source[index])
            next_question = re.match(r'(\d+)\.\s+(.*)', source[index])
            package = re.match(r'Paket (\d+)\s+—', source[index])
            if package or next_question:
                break
            if option:
                options.append({'id': option.group(1), 'text': option.group(2)})
            elif source[index] not in {'Pilih satu jawaban yang paling tepat.'}:
                text.append(source[index])
            index += 1
        packages[current].append({'number': number, 'question': ' '.join(text), 'options': options})
    return packages


def parse_keys(source: list[str]) -> dict[str, dict[int, dict]]:
    packages: dict[str, dict[int, dict]] = {key: {} for key in ('A', 'B', 'C', 'MOTS', 'HOTS')}
    current: str | None = None
    index = 0
    while index < len(source):
        package = re.match(r'Paket (\d+)\s+—', source[index])
        if package:
            current = package_key(package.group(1))
            index += 1
            continue
        question = re.match(r'Soal (\d+)\s+—\s+(.*)', source[index])
        if not current or not question:
            index += 1
            continue
        number = int(question.group(1))
        topic = question.group(2).strip()
        index += 1
        key = 'A'
        explanation: list[str] = []
        while index < len(source):
            if re.match(r'Paket (\d+)\s+—', source[index]) or re.match(r'Soal (\d+)\s+—', source[index]):
                break
            key_match = re.match(r'Kunci:\s*([A-E])', source[index])
            if key_match:
                key = key_match.group(1)
            elif source[index] != 'Analisis pilihan:':
                explanation.append(source[index])
            index += 1
        packages[current][number] = {'topic': topic, 'answer': key, 'explanation': ' '.join(explanation)}
    return packages


def material_markdown(source: list[str]) -> str:
    lines: list[str] = []
    for text in source:
        if text.startswith('BAB '):
            lines.append(f'## {text}')
        elif re.match(r'^\d+\.\d+\s+', text):
            lines.append(f'### {text}')
        elif text in {'Cara menggunakan modul', 'Peta kisi-kisi dan pembagian 35 soal', 'RINGKASAN RUMUS', 'Referensi utama dan pengayaan'}:
            lines.append(f'## {text}')
        else:
            lines.append(text)
        lines.append('')
    return '\n'.join(lines).strip()


participant = parse_participant(paragraphs(SOURCE / 'Naskah_Peserta_5_Paket_35_Soal.docx'))
keys = parse_keys(paragraphs(SOURCE / 'Kunci_dan_Pembahasan_5_Paket.docx'))
questions: dict[str, list[dict]] = {}
for package, items in participant.items():
    questions[package] = []
    for item in items:
        key = keys[package].get(item['number'], {})
        questions[package].append({
            'id': f'MATL-{package}-{item["number"]:02d}',
            'package': package,
            'indicator_id': item['number'],
            'topic': key.get('topic', 'Matematika Tingkat Lanjut'),
            'type': 'PG',
            'options': item['options'],
            'answer': key.get('answer', 'A'),
            'explanation': key.get('explanation', 'Pembahasan tersedia pada dokumen kunci dan pembahasan.'),
            'source_ids': ['MATH_ADVANCED_NEW_2026'],
            'question': item['question'],
        })

material = material_markdown(paragraphs(SOURCE / 'Materi_Mandiri_Matematika_Tingkat_Lanjut.docx'))
payload = {'material': material, 'questions': questions}
OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps({key: len(value) for key, value in questions.items()}, ensure_ascii=False))
