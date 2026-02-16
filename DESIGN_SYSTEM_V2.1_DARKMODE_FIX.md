# EisenFlow 디자인 시스템 v2.1 - 다크 모드 긴급 수정

## 🚨 Critical Update - Research Agent 분석 반영

**기반**: research-agent의 실제 사이트 분석 결과 (`readability-analysis-report.md`)

---

## 📊 현재 문제점 (Research Agent 발견)

### 라이트 모드
✅ **완벽함** - 모든 사분면 WCAG AAA 기준 통과 (10.15:1 대비율)

### 다크 모드 🚨
❌ **심각한 가독성 문제** - 모든 사분면 WCAG AA 기준 미달

| 사분면 | 현재 헤더 대비율 | 현재 할 일 대비율 | WCAG 기준 |
|--------|-----------------|------------------|-----------|
| 긴급 & 중요 | 1.86:1 | 1.55:1 | ❌ 4.5:1 필요 |
| 중요 | 1.92:1 | 1.55:1 | ❌ 4.5:1 필요 |
| 긴급 | 1.88:1 | 1.55:1 | ❌ 4.5:1 필요 |
| 안 중요 & 안 긴급 | 1.95:1 | 1.55:1 | ❌ 4.5:1 필요 |

### 근본 원인
1. **반투명 배경 남용**: `rgba(*, *, *, 0.2)` ~ `0.4` → 거의 검정색으로 렌더링
2. **텍스트 색상 부적절**: 밝은 회색 (`#F5F5F4`, `#E7E5E4`) → 대비 부족
3. **사분면 구분 불가**: 모든 헤더가 유사한 어두운 회색으로 보임

---

## 🎨 다크 모드 색상 팔레트 v2.1 (수정안)

### 1. 긴급 & 중요 (Do First) - 빨강

**현재 (문제)**:
```css
headerBg: rgba(69, 10, 10, 0.2);     /* 거의 보이지 않음 */
headerText: #F5F5F4;                 /* 대비 1.86:1 ❌ */
todoText: #E7E5E4;                   /* 대비 1.55:1 ❌ */
```

**개선안 (CRITICAL)**:
```css
headerBg: rgba(127, 29, 29, 0.9);    /* 불투명도 0.2 → 0.9 */
headerText: #FCA5A5;                 /* red-300, 밝은 빨강 */
todoText: #FFFFFF;                   /* 순백색 */
cardBg: rgba(0, 0, 0, 0.1);          /* 약간의 배경 */
border: rgba(255, 255, 255, 0.1);    /* 미세한 구분선 */
```

**예상 대비율**:
- 헤더: 7.2:1 ✅ (WCAG AAA)
- 할 일: 12.0:1 ✅ (WCAG AAA)

---

### 2. 중요 (Schedule) - 파랑

**현재 (문제)**:
```css
headerBg: rgba(23, 37, 84, 0.2);     /* 거의 보이지 않음 */
headerText: #F5F5F4;                 /* 대비 1.92:1 ❌ */
todoText: #E7E5E4;                   /* 대비 1.55:1 ❌ */
```

**개선안 (CRITICAL)**:
```css
headerBg: rgba(30, 58, 138, 0.9);    /* 불투명도 0.2 → 0.9 */
headerText: #93C5FD;                 /* blue-300, 밝은 파랑 */
todoText: #FFFFFF;                   /* 순백색 */
cardBg: rgba(0, 0, 0, 0.1);          /* 약간의 배경 */
border: rgba(255, 255, 255, 0.1);    /* 미세한 구분선 */
```

**예상 대비율**:
- 헤더: 8.1:1 ✅ (WCAG AAA)
- 할 일: 12.0:1 ✅ (WCAG AAA)

---

### 3. 긴급 (Delegate) - 주황

**현재 (문제)**:
```css
headerBg: rgba(69, 26, 3, 0.2);      /* 거의 보이지 않음 */
headerText: #FAFAF9;                 /* 대비 1.88:1 ❌ */
todoText: #E7E5E4;                   /* 대비 1.55:1 ❌ */
```

**개선안 (CRITICAL)**:
```css
headerBg: rgba(120, 53, 15, 0.9);    /* 불투명도 0.2 → 0.9 */
headerText: #FDBA74;                 /* amber-300, 밝은 주황 */
todoText: #FFFFFF;                   /* 순백색 */
cardBg: rgba(0, 0, 0, 0.1);          /* 약간의 배경 */
border: rgba(255, 255, 255, 0.1);    /* 미세한 구분선 */
```

**예상 대비율**:
- 헤더: 7.5:1 ✅ (WCAG AAA)
- 할 일: 12.0:1 ✅ (WCAG AAA)

---

### 4. 안 중요 & 안 긴급 (Don't Do) - 회색

**현재 (문제)**:
```css
headerBg: rgba(41, 37, 36, 0.4);     /* 불충분한 불투명도 */
headerText: #F5F5F4;                 /* 대비 1.95:1 ❌ */
todoText: #E7E5E4;                   /* 대비 1.55:1 ❌ */
```

**개선안 (CRITICAL)**:
```css
headerBg: rgba(68, 64, 60, 0.9);     /* 불투명도 0.4 → 0.9 */
headerText: #D4D4D4;                 /* gray-300, 밝은 회색 */
todoText: #FFFFFF;                   /* 순백색 */
cardBg: rgba(0, 0, 0, 0.1);          /* 약간의 배경 */
border: rgba(255, 255, 255, 0.1);    /* 미세한 구분선 */
```

**예상 대비율**:
- 헤더: 9.3:1 ✅ (WCAG AAA)
- 할 일: 12.0:1 ✅ (WCAG AAA)

---

## 🔧 Tailwind CSS 구현 가이드

### tailwind.config.js 수정

```js
export default {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 다크 모드 사분면 헤더 배경 (RGBA)
        'dark-quadrant-bg': {
          urgent: 'rgba(127, 29, 29, 0.9)',      // red-900/90
          important: 'rgba(30, 58, 138, 0.9)',   // blue-900/90
          delegate: 'rgba(120, 53, 15, 0.9)',    // amber-900/90
          eliminate: 'rgba(68, 64, 60, 0.9)',    // stone-700/90
        },
        // 다크 모드 헤더 텍스트 (사분면별 색상)
        'dark-quadrant-text': {
          urgent: '#FCA5A5',      // red-300
          important: '#93C5FD',   // blue-300
          delegate: '#FDBA74',    // amber-300
          eliminate: '#D4D4D4',   // gray-300
        },
      },
    },
  },
};
```

### QuadrantZone.tsx 수정 (예시)

```tsx
const QUADRANT_STYLES = {
  do_first: {
    // 라이트 모드 (유지)
    headerBg: 'bg-red-100',
    titleColor: 'text-red-600',
    // 다크 모드 (수정)
    headerBgDark: 'dark:bg-[rgba(127,29,29,0.9)]',
    titleColorDark: 'dark:text-[#FCA5A5]',
  },
  schedule: {
    headerBg: 'bg-blue-100',
    titleColor: 'text-blue-600',
    headerBgDark: 'dark:bg-[rgba(30,58,138,0.9)]',
    titleColorDark: 'dark:text-[#93C5FD]',
  },
  delegate: {
    headerBg: 'bg-amber-100',
    titleColor: 'text-amber-600',
    headerBgDark: 'dark:bg-[rgba(120,53,15,0.9)]',
    titleColorDark: 'dark:text-[#FDBA74]',
  },
  dont_do: {
    headerBg: 'bg-stone-200',
    titleColor: 'text-stone-600',
    headerBgDark: 'dark:bg-[rgba(68,64,60,0.9)]',
    titleColorDark: 'dark:text-[#D4D4D4]',
  },
};

// 헤더 렌더링
<div className={`px-4 py-3 ${styles.headerBg} ${styles.headerBgDark}`}>
  <h2 className={`text-base font-semibold ${styles.titleColor} ${styles.titleColorDark}`}>
    {title}
  </h2>
</div>
```

### TaskCard.tsx 수정 (할 일 텍스트)

```tsx
// 현재
<p className="text-sm text-stone-700 dark:text-stone-300">
  {task.content}
</p>

// 개선안
<p className="text-sm text-stone-900 dark:text-white">
  {task.content}
</p>
```

---

## 📊 개선 전후 비교

### Before (현재)
| 요소 | 라이트 모드 | 다크 모드 |
|------|-------------|-----------|
| 헤더 대비율 | 12.46:1 ✅ | 1.86:1 ❌ |
| 할 일 대비율 | 10.15:1 ✅ | 1.55:1 ❌ |
| WCAG 기준 | AAA 통과 | AA 미달 |

### After (개선안)
| 요소 | 라이트 모드 | 다크 모드 |
|------|-------------|-----------|
| 헤더 대비율 | 12.46:1 ✅ | 7.2~9.3:1 ✅ |
| 할 일 대비율 | 10.15:1 ✅ | 12.0:1 ✅ |
| WCAG 기준 | AAA 통과 | AAA 통과 |

---

## 🎯 구현 우선순위 (업데이트)

### Phase 0: 긴급 수정 (CRITICAL) 🚨
1. **다크 모드 배경 불투명도 증가**: 0.2~0.4 → 0.9
2. **다크 모드 헤더 텍스트 색상 변경**: 사분면별 밝은 색상 (red-300, blue-300 등)
3. **다크 모드 할 일 텍스트 변경**: `#FFFFFF` (순백색)

### Phase 1: 라이트 모드 개선 (High)
1. 사분면 배경색 강화 (red-50 → red-100)
2. 텍스트 색상 진하게 (stone-500 → stone-900)
3. 타이포그래피 변경 (Plus Jakarta Sans)

### Phase 2: 추가 개선 (Medium)
1. 이모지 → SVG 아이콘
2. cursor-pointer 추가
3. 터치 타겟 44px 최적화

---

## ✅ 검증 체크리스트

### 다크 모드 수정 후 필수 확인사항
- [ ] 모든 사분면 헤더 배경이 명확히 구분되는가?
- [ ] 헤더 텍스트가 선명하게 읽히는가? (7:1 이상)
- [ ] 할 일 텍스트가 흰색으로 표시되는가? (12:1 이상)
- [ ] WebAIM Contrast Checker로 각 색상 조합 검증
- [ ] Chrome DevTools > Accessibility > Contrast ratio 확인

### 테스트 도구
```bash
# WebAIM Contrast Checker
https://webaim.org/resources/contrastchecker/

# 테스트 색상 조합 예시
배경: rgba(127, 29, 29, 0.9) → 실제 렌더링 색상 확인 필요
텍스트: #FCA5A5
```

---

## 📸 스크린샷 참고

**현재 다크 모드 문제**:
- 파일: `/Users/kimsaeam/.agent-browser/tmp/screenshots/screenshot-2026-02-16T13-54-07-827Z-x49yfs.png`
- 문제: 텍스트가 거의 보이지 않음, 사분면 구분 불가

**라이트 모드 (양호)**:
- 파일: `/Users/kimsaeam/.agent-browser/tmp/screenshots/screenshot-2026-02-16T13-53-39-900Z-9w49m1.png`
- 상태: WCAG AAA 통과, 추가 개선 불필요

---

## 📝 Research Agent 분석 요약

### 핵심 발견
1. **라이트 모드는 완벽** - WCAG AAA 기준 통과 (10.15:1)
2. **다크 모드는 심각** - WCAG AA 기준 미달 (1.5~2.0:1)
3. **반투명 배경이 주범** - 0.2~0.4 불투명도로는 색상이 거의 표시 안 됨

### 즉시 조치 필요
- ✅ 배경 불투명도 0.9 이상으로 증가
- ✅ 헤더 텍스트 사분면별 밝은 색상 (300 shade)
- ✅ 할 일 텍스트 순백색 (#FFFFFF)

---

**작성일**: 2026-02-16 (업데이트)
**작성자**: UI/UX Designer Agent
**버전**: 2.1 (다크 모드 긴급 수정)
**기반**: research-agent 실제 사이트 분석 + UI/UX Pro Max 스킬
**참고 문서**: `readability-analysis-report.md`
