import json
import re
from pathlib import Path

from docx import Document


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'Materi Soal New' / 'Modul_PJOK_XII_Revisi_200_Soal_Unik.docx'
OUTPUT = ROOT / 'src' / 'content' / 'pjokData.json'


def clean_text(value: str) -> str:
    return value.replace('\u00a0', ' ').replace('�', '−').strip()


def parse_option(value: str) -> tuple[str, str]:
    match = re.match(r'^([A-E])\.\s+(.*)$', clean_text(value))
    if not match:
        raise ValueError(f'Format opsi PJOK tidak dikenali: {value!r}')
    option_id, text = match.groups()
    return option_id, text.split(' — ', 1)[0].strip()


def parse_analysis(value: str) -> tuple[str, str]:
    match = re.match(r'^([A-E])\.\s+(.*)$', clean_text(value))
    if not match:
        raise ValueError(f'Format analisis PJOK tidak dikenali: {value!r}')
    option_id, text = match.groups()
    return option_id, text


def table_to_markdown(table) -> str:
    rows = [[clean_text(cell.text).replace('|', '\\|') for cell in row.cells] for row in table.rows]
    if not rows:
        return ''
    header = '| ' + ' | '.join(rows[0]) + ' |'
    divider = '| ' + ' | '.join('---' for _ in rows[0]) + ' |'
    body = ['| ' + ' | '.join(row) + ' |' for row in rows[1:]]
    return '\n'.join([header, divider, *body])


def main() -> None:
    document = Document(SOURCE)
    paragraphs = [clean_text(paragraph.text) for paragraph in document.paragraphs]
    topic_starts = [
        (index, paragraph)
        for index, paragraph in enumerate(document.paragraphs)
        if paragraph.style.name == 'Heading 1'
        and clean_text(paragraph.text) in {'KEBUGARAN JASMANI', 'PERMAINAN BOLA VOLI', 'RENANG', 'PERMAINAN BOLA BASKET'}
    ]
    materials = []
    for position, (start, heading) in enumerate(topic_starts):
        end = topic_starts[position + 1][0] if position + 1 < len(topic_starts) else next(
            index for index, paragraph in enumerate(document.paragraphs[start + 1 :], start + 1)
            if paragraph.style.name == 'Heading 1' and clean_text(paragraph.text) == 'RUMUS DAN HAL YANG SERING TERTUKAR'
        )
        body = []
        for paragraph in document.paragraphs[start + 1 : end]:
            text = clean_text(paragraph.text)
            if not text:
                continue
            if paragraph.style.name == 'Heading 2':
                body.append(f'## {text}')
            elif paragraph.style.name == 'Normal':
                body.append(text)
        materials.append({'slug': f'pjok-{position + 1}', 'title': clean_text(heading.text).title(), 'markdown': '\n\n'.join(body)})

    # Tabel inti dari modul dipertahankan sebagai tabel Markdown agar tetap terbaca di halaman materi.
    if len(materials) == 4 and len(document.tables) >= 4:
        materials[0]['markdown'] += f"\n\n## Peta cakupan materi\n\n{table_to_markdown(document.tables[0])}\n\n## Unsur dan contoh tes\n\n{table_to_markdown(document.tables[1])}"
        materials[2]['markdown'] += f"\n\n## Perbandingan empat gaya\n\n{table_to_markdown(document.tables[2])}"
        materials[3]['markdown'] += f"\n\n## Hal yang sering tertukar\n\n{table_to_markdown(document.tables[3])}"

    package_starts = [
        (index, paragraph)
        for index, paragraph in enumerate(paragraphs)
        if re.match(r'^PAKET [1-5] ', paragraph)
    ]
    packages = []
    for package_index, (start, package_heading) in enumerate(package_starts):
        end = package_starts[package_index + 1][0] if package_index + 1 < len(package_starts) else len(paragraphs)
        questions = []
        index = start + 1
        while index < end:
            question_match = re.match(r'^(\d{2})\. \[(.*?)\] (.+)$', paragraphs[index])
            if not question_match:
                index += 1
                continue
            number, topic, stem = question_match.groups()
            options = {}
            for option_line in paragraphs[index + 1 : index + 6]:
                option_id, option_text = parse_option(option_line)
                options[option_id] = option_text
            key_match = re.match(r'^Kunci:\s*([A-E])$', paragraphs[index + 6])
            if not key_match:
                raise ValueError(f'Kunci PJOK tidak ditemukan untuk soal {number} paket {package_index + 1}')
            key = key_match.group(1)
            option_explanations = {}
            for analysis_line in paragraphs[index + 7 : index + 12]:
                option_id, analysis = parse_analysis(analysis_line)
                analysis = re.sub(r'^(Pengecoh|Benar)\.\s*', '', analysis)
                option_explanations[option_id] = analysis
            package_id = ['A', 'B', 'C', 'MOTS', 'HOTS'][package_index]
            questions.append({
                'id': f'PJOK-{package_id}-{number}',
                'package': package_id,
                'indicator_id': int(number),
                'topic': topic,
                'type': 'PG',
                'question': stem,
                'options': [{'id': option_id, 'text': options[option_id]} for option_id in 'ABCDE'],
                'answer': key,
                'explanation': option_explanations[key],
                'option_explanations': option_explanations,
                'difficulty': 'Sulit' if package_id == 'HOTS' else 'Sedang',
                'cognitive_level': 'C4' if package_id == 'HOTS' else 'C3',
                'source_ids': ['PJOK_XII_REVISI_2026'],
            })
            index += 12
        packages.append({'id': ['A', 'B', 'C', 'MOTS', 'HOTS'][package_index], 'questions': questions})

    payload = {'materials': materials, 'packages': packages}
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'Wrote {OUTPUT} with {sum(len(package["questions"]) for package in packages)} questions')


if __name__ == '__main__':
    main()
