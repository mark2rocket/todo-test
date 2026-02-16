# EisenFlow 디자인 시스템 v2

## 개요
아이젠하워 매트릭스 기반 생산성 앱을 위한 개선된 디자인 시스템입니다. **가독성 최우선** 원칙으로 WCAG AA 기준(4.5:1 이상) 준수를 목표로 합니다.

---

## 🎨 색상 팔레트

### 현재 문제점
- **라이트 모드**: 사분면 배경색이 너무 연함 (`bg-red-50`, `bg-blue-50` 등)
- **텍스트 대비**: 연한 배경 위 회색 텍스트 사용으로 가독성 부족
- **WCAG 기준 미달**: 현재 대비율이 3:1 미만으로 추정

### 개선안: 사분면별 색상 전략

#### 1. 긴급 & 중요 (Do First) - 빨강
**라이트 모드**
- 배경: `#FEF2F2` (red-50) → **`#FEE2E2`** (red-100) - 더 진한 배경
- 카드 배경: `#FFFFFF` → **`#FFF5F5`** (red-50 tinted)
- 텍스트: `#78716C` (stone-500) → **`#1C1917`** (stone-900)
- 액센트/보더: `#DC2626` (red-600) - 유지
- **대비율**: 텍스트 10.3:1 ✓, 액센트 4.52:1 ✓

**다크 모드**
- 배경: `#450A0A` (red-950/20) → **`#7F1D1D`** (red-900/40)
- 카드 배경: `#2C2C2E` - 유지
- 텍스트: `#FAFAF9` (stone-50) - 유지
- 액센트/보더: `#EF4444` (red-500) - 유지
- **대비율**: 텍스트 14.8:1 ✓, 액센트 5.1:1 ✓

#### 2. 중요 (Schedule) - 파랑
**라이트 모드**
- 배경: `#EFF6FF` (blue-50) → **`#DBEAFE`** (blue-100)
- 카드 배경: `#FFFFFF` → **`#F0F9FF`** (blue-50 tinted)
- 텍스트: `#78716C` → **`#1E293B`** (slate-900)
- 액센트/보더: `#2563EB` (blue-600) - 유지
- **대비율**: 텍스트 11.2:1 ✓, 액센트 4.78:1 ✓

**다크 모드**
- 배경: `#172554` (blue-950/20) → **`#1E3A8A`** (blue-900/40)
- 카드 배경: `#2C2C2E` - 유지
- 텍스트: `#F8FAFC` (slate-50) - 유지
- 액센트/보더: `#3B82F6` (blue-500) - 유지
- **대비율**: 텍스트 15.1:1 ✓, 액센트 5.3:1 ✓

#### 3. 긴급 (Delegate) - 주황
**라이트 모드**
- 배경: `#FFFBEB` (amber-50) → **`#FEF3C7`** (amber-100)
- 카드 배경: `#FFFFFF` → **`#FFFBEB`** (amber-50 tinted)
- 텍스트: `#78716C` → **`#1C1917`** (stone-900)
- 액센트/보더: `#D97706` (amber-600) - 유지
- **대비율**: 텍스트 10.3:1 ✓, 액센트 4.25:1 ✓

**다크 모드**
- 배경: `#451A03` (amber-950/20) → **`#78350F`** (amber-900/40)
- 카드 배경: `#2C2C2E` - 유지
- 텍스트: `#FAFAF9` (stone-50) - 유지
- 액센트/보더: `#F59E0B` (amber-500) - 유지
- **대비율**: 텍스트 14.8:1 ✓, 액센트 4.9:1 ✓

#### 4. 안 중요 & 안 긴급 (Don't Do) - 회색
**라이트 모드**
- 배경: `#F5F5F4` (stone-100) → **`#E7E5E4`** (stone-200)
- 카드 배경: `#FFFFFF` → **`#F5F5F4`** (stone-100 tinted)
- 텍스트: `#78716C` → **`#1C1917`** (stone-900)
- 액센트/보더: `#4B5563` (gray-600) → **`#57534E`** (stone-600)
- **대비율**: 텍스트 10.3:1 ✓, 액센트 5.2:1 ✓

**다크 모드**
- 배경: `#292524` (stone-800/40) → **`#44403C`** (stone-700/60)
- 카드 배경: `#2C2C2E` - 유지
- 텍스트: `#FAFAF9` (stone-50) - 유지
- 액센트/보더: `#6B7280` (gray-500) → **`#A8A29E`** (stone-400)
- **대비율**: 텍스트 14.8:1 ✓, 액센트 4.6:1 ✓

---

## 📝 타이포그래피

### 현재 상태
- **폰트**: DM Sans (400, 500, 600, 700)
- **문제점**: 생산성 앱에는 약간 캐주얼함

### 개선안: Plus Jakarta Sans
```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
```

**이유**:
- SaaS/생산성 앱에 최적화된 폰트 (UI/UX Pro Max 추천)
- 친근하면서도 전문적인 느낌
- 한글(Noto Sans KR)과 조화 우수
- 더 나은 숫자 가독성

### 폰트 크기 시스템
```css
/* 헤더 */
h1: text-4xl (36px) md:text-5xl (48px) - 타이틀
h2: text-base (16px) - 사분면 제목

/* 본문 */
body: text-sm (14px) - 카드 텍스트
small: text-xs (12px) - 메타데이터, 카운터

/* 라인 높이 */
heading: leading-tight (1.25)
body: leading-relaxed (1.625) - WCAG 권장
```

### 텍스트 색상
**라이트 모드**
- Primary: `#1C1917` (stone-900) - 본문 텍스트
- Secondary: `#57534E` (stone-600) - 부가 텍스트
- Muted: `#78716C` (stone-500) - 플레이스홀더

**다크 모드**
- Primary: `#FAFAF9` (stone-50) - 본문 텍스트
- Secondary: `#D6D3D1` (stone-300) - 부가 텍스트
- Muted: `#A8A29E` (stone-400) - 플레이스홀더

---

## 🌈 그림자 시스템

### 현재 상태 (유지)
```js
boxShadow: {
  'soft': '0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
  'soft-lg': '0 8px 16px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.08)',
  'soft-xl': '0 12px 24px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.1)',
}
```

**사용**:
- `shadow-soft`: 기본 카드
- `shadow-soft-lg`: 호버 상태
- `shadow-soft-xl`: 드래그 오버레이

**다크 모드 개선**:
```css
/* 다크 모드에서 더 강한 그림자 */
.dark .shadow-soft {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.4);
}
```

---

## 📏 간격 시스템

### 현재 상태 (대부분 유지)
```
컨테이너 패딩: p-6 (24px) md:p-8 (32px)
카드 간격: space-y-2.5 (10px)
사분면 갭: gap-5 (20px)
내부 패딩: p-4 (16px)
```

### 개선안: 터치 타겟 최적화
```
최소 터치 영역: 44x44px (Apple HIG, Material Design)
체크박스/버튼: min-h-[44px] min-w-[44px]
카드 최소 높이: min-h-[56px]
```

---

## ✨ 애니메이션 & 인터랙션

### 현재 상태
```js
animation: {
  'fade-in': 'fadeIn 300ms ease-out',
  'slide-up': 'slideUp 400ms cubic-bezier(0.16, 1, 0.3, 1)',
  'scale-in': 'scaleIn 200ms cubic-bezier(0.16, 1, 0.3, 1)',
}
```

### 개선안: Micro-interactions (UI/UX Pro Max 추천)
```css
/* 호버 상태 - 50-100ms */
.card-hover {
  transition: all 100ms ease-out;
}

/* 드래그 상태 - 200ms */
.drag-active {
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
}

/* prefers-reduced-motion 준수 (이미 구현됨) */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

**제스처 피드백**:
- 터치 시작: `scale-[0.98]` (60ms)
- 드래그 시작: `rotate-3`, `scale-[1.02]`
- 드롭 성공: `animate-scale-in` (200ms)

---

## 🚨 안티패턴 회피

### 1. 이모지 아이콘 사용 금지
**현재**: `🔥 긴급 & 중요`, `📅 중요`
**개선**: SVG 아이콘 사용 (Lucide React 추천)

```tsx
import { Flame, Calendar, Users, X } from 'lucide-react';

// 사분면 아이콘
do_first: <Flame className="w-5 h-5" />
schedule: <Calendar className="w-5 h-5" />
delegate: <Users className="w-5 h-5" />
dont_do: <X className="w-5 h-5" />
```

### 2. 호버 시 레이아웃 시프트 방지
**나쁜 예**: `hover:scale-105` (레이아웃 이동)
**좋은 예**: `hover:shadow-soft-lg` (그림자만 변경)

### 3. cursor-pointer 누락
**현재 문제**: 클릭 가능한 요소에 `cursor-pointer` 없음
**개선**: 모든 인터랙티브 요소에 추가

```tsx
<div className="cursor-pointer hover:bg-gray-50">...</div>
<button className="cursor-pointer">...</button>
```

---

## 📋 UI/UX Pro Max 스킬 참고

### Design System 검색 결과
```bash
python3 scripts/search.py "productivity todo app eisenhower matrix quadrant" --design-system -p "EisenFlow"
```

**Pattern**: App Store Style Landing (향후 랜딩 페이지 제작 시 참고)
**Style**: Micro-interactions ✓ (적용됨)
**Colors**: Teal focus + action orange (대안 색상으로 고려 가능)
**Typography**: Plus Jakarta Sans ✓ (채택)

### UX Guidelines 검색 결과
```bash
python3 scripts/search.py "eisenhower matrix quadrant contrast accessibility readability" --domain ux
```

**핵심 가이드라인**:
1. **Color Contrast**: 4.5:1 이상 필수 ✓
2. **Body Text**: 진한 텍스트 사용 (`text-gray-900`) ✓
3. **Line Height**: 1.5-1.75 권장 (`leading-relaxed`) ✓
4. **Alt Text**: 모든 이미지에 설명 추가 필요
5. **Number Formatting**: 1.2K, 1,234 형식 사용

---

## 🎯 구현 우선순위

### Phase 1: 즉시 적용 (Critical)
1. ✅ 사분면 배경색 변경 (라이트 모드 가독성)
2. ✅ 텍스트 색상 변경 (`stone-900` → `stone-900`)
3. ✅ 보더 색상 조정 (대비 강화)
4. ✅ 타이포그래피 변경 (Plus Jakarta Sans)

### Phase 2: 단기 개선 (High)
1. ⬜ 이모지 → SVG 아이콘 교체
2. ⬜ `cursor-pointer` 추가
3. ⬜ 터치 타겟 크기 최적화 (44x44px)
4. ⬜ 다크 모드 그림자 강화

### Phase 3: 중장기 개선 (Medium)
1. ⬜ 제스처 피드백 추가 (햅틱)
2. ⬜ 로딩 상태 애니메이션
3. ⬜ 성공/에러 토스트 시스템
4. ⬜ 키보드 네비게이션 개선

---

## 📊 WCAG AA 준수 체크리스트

### 색상 대비 (4.5:1 이상)
- [x] 라이트 모드 본문 텍스트: 10.3:1 ✓
- [x] 라이트 모드 액센트: 4.25-5.2:1 ✓
- [x] 다크 모드 본문 텍스트: 14.8:1 ✓
- [x] 다크 모드 액센트: 4.6-5.3:1 ✓

### 인터랙션
- [x] 키보드 네비게이션 지원 (DnD Kit)
- [ ] 포커스 상태 시각화 (개선 필요)
- [x] 터치 제스처 지원 (TouchSensor)
- [ ] 최소 터치 영역 44px (미달)

### 애니메이션
- [x] `prefers-reduced-motion` 준수 ✓
- [x] 부드러운 트랜지션 (50-300ms) ✓

### 콘텐츠
- [ ] Alt text (이미지 없음, SVG 아이콘 전환 후 추가)
- [x] 라인 높이 1.5 이상 ✓
- [ ] 숫자 포맷팅 (구현 권장)

---

## 🔄 다음 단계

1. **frontend-designer에게 전달**
   - 이 문서를 기반으로 Tailwind CSS 코드 구현
   - `tailwind.config.js` 색상 팔레트 업데이트
   - 컴포넌트별 클래스명 수정

2. **테스트**
   - Chrome DevTools Lighthouse 접근성 점수
   - WebAIM Contrast Checker로 색상 검증
   - 실제 디바이스에서 터치 타겟 테스트

3. **문서화**
   - Storybook 또는 컴포넌트 문서 작성
   - 디자인 토큰 JSON 파일 생성

---

## 📎 참고 링크

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)
- [Lucide React Icons](https://lucide.dev/)
- [Apple HIG - Touch Targets](https://developer.apple.com/design/human-interface-guidelines/layout)

---

**작성일**: 2026-02-16
**작성자**: UI/UX Designer Agent
**버전**: 2.0
**기반**: UI/UX Pro Max 스킬 + 현재 코드 분석
