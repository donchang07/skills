# chang-ppt v1.7 변경 목록 (2026-12)

저장소 `chang-ppt/`에 같은 경로로 덮어쓰면 된다. 바뀐 원문은 각 파일 안에 `<!-- 원문: ... -->`(md) 또는 `# 원문:`(ps1) 주석으로 남겼다.

| 경로 | 상태 | 내용 |
|---|---|---|
| SKILL.md | 수정 | 사실 정리 원칙, 결론 2줄 제목 아래 가운데 정렬, 간지 파트 목록, 색 축소, 연결선 맨 뒤, 점검 항목 |
| references/color-system.md | 수정 | 단일 색 세트, 강조 #2563EB, 주황은 주의 전용, 보라·청록 중지 |
| references/story-contract.md | 수정 | narrative 위치·크기·정렬, 사실 정리 원칙 절 |
| references/presentation-design.md | 수정 | 논문은 논문이 밝힌 한계만, 비유보다 기술 용어 |
| references/layout-patterns.md | 수정 | 간지 패턴, 본문 가로 가운데, 연결선 레이어 |
| references/table-contract.md | 수정 | 해석 열 금지, 원문 인용, 행 증가 시 겹침 확인 |
| references/tooling-qa.md | 수정 | apply_layout_b.py, 해석 문구 검사, 렌더 확인 기준 |
| references/orchestration.md | 수정 | 에이전트별 사실 정리 원칙·QA 판정 |
| references/layout-b.md | 신규 | 결론 상단 배치 좌표·색 |
| scripts/apply_layout_b.py | 신규 | 기존 덱 일괄 변환(마스터·노트·차트·표 보존) |
| scripts/apply_narrative.ps1 | 수정 | mode=top(기본, 19/13pt 가운데) 추가, mode=bottom은 이전 방식 |

## 미반영
- scripts/inspect_deck.py: 파일을 받지 못해 수정하지 못했다. 19/17pt·13pt, 가운데 정렬, 제목 아래 위치 기준으로 검사를 바꿔야 한다.
- template.pptx, check_terms.py, check_skill.py, brand_tables.py: 변경 없음.
- 스크립트는 이 환경에서 실행 검증하지 못했다. 사본 PPT로 먼저 시험할 것.
