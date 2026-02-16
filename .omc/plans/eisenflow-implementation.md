# EisenFlow 구현 계획

**프로젝트:** EisenFlow - 아이젠하워 매트릭스 투두 앱
**기반 문서:** prd.md
**생성일:** 2026-02-16
**버전:** 1.1 (수정 - Architect/Critic 피드백 반영)

---

## 🔄 v1.1 변경 사항 (Architect/Critic 피드백 반영)

### Critical 이슈 해결
1. ✅ **Tailwind CSS 버전 통일:** v4.0 → v3.x (안정성 우선)
2. ✅ **@dnd-kit/sortable 제거:** 분면 내 재정렬은 v2.0으로 연기
3. ✅ **함수 시그니처 명시:** `addTask(content, quadrant = 'do_first')` 구체화
4. ✅ **에러 핸들링 구체화:** UUID 폴백, LocalStorage 에러, Error Boundary 추가
5. ✅ **MVP 범위 명시:** US-3(완료 존), US-5(휴지통) 제외 사유 문서화

### 추가 개선사항
- ✅ 키보드 단축키 'C' 충돌 방지 (input/textarea 체크)
- ✅ Framer Motion `whileDrag` 제거 (isDragging 기반으로 변경)
- ✅ ErrorBoundary 컴포넌트 추가
- ✅ PRD 커버리지 평가 (70-80%)

---

## 요구사항 요약

### 핵심 목표
- 4분면 아이젠하워 매트릭스 UI로 업무 우선순위 시각화
- 직관적인 드래그 앤 드롭 경험 (60fps 필수)
- LocalStorage 기반 완벽한 데이터 영속성
- Cyberpunk 테마의 고급 UI/UX

### 기술 스택
- **Frontend:** React 18 + TypeScript + Vite
- **상태관리:** Zustand with persist middleware
- **드래그앤드롭:** @dnd-kit/core (분면 간 이동)
- **스타일링:** Tailwind CSS 3.x
- **애니메이션:** Framer Motion
- **아이콘:** Lucide React
- **UUID 생성:** crypto.randomUUID() (폴백 포함)

### 제약사항
- 백엔드 없음 (Client-Only)
- 드래그 시 0.1초 이상 지연 불허
- 새로고침 후에도 데이터 보존 필수

---

## Acceptance Criteria (검증 가능한 기준)

### AC-1: 프로젝트 초기화
- [ ] `npm run dev` 실행 시 Vite 개발 서버가 5초 이내 구동
- [ ] TypeScript 컴파일 에러 0개
- [ ] Tailwind CSS가 정상 작동 (테스트 클래스 렌더링 확인)

### AC-2: 데이터 구조 및 스토어
- [ ] `Task` 및 `Quadrant` 타입이 prd.md의 명세와 일치
- [ ] Zustand 스토어가 state 변경 시 자동으로 LocalStorage에 저장
- [ ] 브라우저 새로고침 후 마지막 상태 복원 (수동 테스트)

### AC-3: UI 레이아웃
- [ ] 4분면 그리드가 viewport에 꽉 차게 표시 (2x2 레이아웃)
- [ ] 각 분면의 배경색이 PRD의 Neon 컬러로 구분 (Red/Blue/Green/Grey)
- [ ] 반응형: 768px 이하에서 세로 스택 레이아웃으로 전환

### AC-4: 태스크 카드
- [ ] Glassmorphism 스타일 적용 (backdrop-blur + 반투명 배경)
- [ ] 카드 내 완료 체크박스 및 삭제 버튼 표시
- [ ] React.memo 적용으로 불필요한 리렌더 방지 (React DevTools로 확인)

### AC-5: 드래그 앤 드롭
- [ ] 카드를 집으면 DragOverlay에 클론 렌더링, 원본은 opacity 0.5
- [ ] 다른 분면 위로 드래그 시 해당 영역 배경색 하이라이트
- [ ] 드롭 시 quadrant 속성 업데이트 및 새 분면에 카드 표시
- [ ] 드래그 동작이 60fps 유지 (Chrome DevTools Performance 프로파일 확인)

### AC-6: 태스크 추가
- [ ] 하단 Quick Add 입력창에서 Enter 키로 태스크 생성
- [ ] FAB (+) 버튼 클릭 시 입력창 포커스
- [ ] 단축키 `C` 입력 시 입력창 포커스 (useEffect + keydown 이벤트)

### AC-7: 완료 처리
- [ ] 체크박스 클릭 시 isCompleted 토글
- [ ] 완료된 카드는 opacity 0.5 + 취소선 스타일
- [ ] 완료 시 Framer Motion의 spring 애니메이션 (scale 축소)

### AC-8: 초기 데이터
- [ ] LocalStorage가 비어있을 때 온보딩용 샘플 태스크 3-5개 자동 생성
- [ ] 샘플 태스크는 각 분면의 의미를 설명하는 내용 포함

---

## 구현 단계

### Phase 1: 프로젝트 초기화 및 설정

**Step 1.1: Vite 프로젝트 생성**
```bash
npm create vite@latest . -- --template react-ts
npm install
```

**Step 1.2: 필수 의존성 설치**
```bash
npm install zustand @dnd-kit/core framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**참고:** @dnd-kit/sortable은 MVP 범위에서 제외 (분면 내 재정렬 기능은 v2.0에서 구현)

**Step 1.3: Tailwind CSS 설정**
- 파일: `tailwind.config.js`
- 내용: Cyberpunk 테마 컬러 추가
  ```js
  colors: {
    neon: {
      red: '#FF073A',
      blue: '#00D9FF',
      green: '#39FF14',
      grey: '#6B7280'
    }
  }
  ```
- 파일: `src/index.css`
- 내용: Tailwind directives 및 기본 스타일 (배경 #121212)

**검증:** `npm run dev` 실행 및 Tailwind 클래스 테스트

---

### Phase 2: 타입 정의 및 Zustand 스토어

**Step 2.1: 타입 정의**
- 파일: `src/types/task.ts` (신규 생성)
- 내용:
  ```typescript
  export type Quadrant = 'do_first' | 'schedule' | 'delegate' | 'dont_do';

  export interface Task {
    id: string;
    content: string;
    quadrant: Quadrant;
    isCompleted: boolean;
    createdAt: number;
    order: number;
  }
  ```

**Step 2.2: Zustand 스토어 구현**
- 파일: `src/store/taskStore.ts` (신규 생성)
- 내용:
  - `create` + `persist` 미들웨어 설정
  - LocalStorage key: `'eisenflow-storage'`
  - 초기 상태: `tasks: []`
  - 액션 시그니처:
    ```typescript
    addTask: (content: string, quadrant: Quadrant = 'do_first') => void
    moveTask: (taskId: string, newQuadrant: Quadrant) => void
    toggleComplete: (taskId: string) => void
    deleteTask: (taskId: string) => void
    ```
  - UUID 생성 함수 (crypto.randomUUID 폴백 포함):
    ```typescript
    const generateId = () =>
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).slice(2);
    ```
  - 에러 핸들링:
    - `persist` 미들웨어의 `onRehydrateStorage` 콜백에서 JSON parse 에러 시 `{ tasks: [] }` 반환
    - `localStorage.setItem` 호출을 try-catch로 감싸고, quota 초과 시 콘솔 경고

**Step 2.3: 초기 샘플 데이터**
- 파일: `src/utils/sampleData.ts` (신규 생성)
- 내용: 온보딩용 샘플 태스크 3-5개 정의
- 로직: `taskStore.ts`에서 LocalStorage가 비어있으면 샘플 데이터 로드

**검증:**
- 스토어에 태스크 추가 후 브라우저 새로고침
- LocalStorage에 `eisenflow-storage` 키 존재 확인

---

### Phase 3: UI 레이아웃 및 테마

**Step 3.1: App 컴포넌트 리팩터링**
- 파일: `src/App.tsx`
- 내용:
  - 4분면 그리드 레이아웃 (Tailwind Grid: `grid grid-cols-2 grid-rows-2`)
  - 각 분면을 `QuadrantZone` 컴포넌트로 분리

**Step 3.2: QuadrantZone 컴포넌트**
- 파일: `src/components/QuadrantZone.tsx` (신규 생성)
- Props: `quadrant: Quadrant`, `title: string`, `accentColor: string`
- 내용:
  - 분면 타이틀 및 배경 스타일
  - 해당 quadrant의 태스크 리스트 렌더링
  - Droppable zone 역할 (Phase 5에서 구현)

**Step 3.3: 전역 스타일**
- 파일: `src/index.css`
- 내용:
  - 배경: `#121212`
  - 폰트: Inter 또는 JetBrains Mono (Google Fonts)
  - Glassmorphism 유틸리티 클래스

**검증:**
- 4분면이 viewport를 2x2로 균등 분할
- 각 분면의 타이틀과 accent color 표시

---

### Phase 4: 태스크 카드 컴포넌트

**Step 4.1: TaskCard 컴포넌트**
- 파일: `src/components/TaskCard.tsx` (신규 생성)
- Props: `task: Task`, `onToggleComplete`, `onDelete`
- 내용:
  - Glassmorphism 스타일 (backdrop-blur-md, bg-white/10)
  - 태스크 내용 표시
  - 완료 체크박스 (Lucide Check 아이콘)
  - 삭제 버튼 (Lucide Trash2 아이콘)
  - 완료 상태일 때 opacity 0.5 + line-through

**Step 4.2: React.memo 최적화**
- `TaskCard`를 `React.memo`로 래핑
- props 비교 함수로 불필요한 리렌더 방지

**검증:**
- 카드가 Glassmorphism 스타일로 렌더링
- 체크박스 클릭 시 완료 상태 토글
- 삭제 버튼 클릭 시 카드 제거

---

### Phase 5: 드래그 앤 드롭

**Step 5.1: DndContext 설정**
- 파일: `src/App.tsx`
- 내용:
  - `@dnd-kit/core`의 `DndContext`로 앱 래핑
  - `useSensors` 설정 (PointerSensor, KeyboardSensor)
  - `onDragEnd` 핸들러 구현 (quadrant 변경 로직)

**Step 5.2: Droppable 영역**
- 파일: `src/components/QuadrantZone.tsx`
- 내용:
  - `@dnd-kit/core`의 `useDroppable` 훅 사용
  - `setNodeRef`를 분면 컨테이너에 바인딩
  - `isOver` 상태에 따라 배경색 하이라이트

**Step 5.3: Draggable 카드**
- 파일: `src/components/TaskCard.tsx`
- 내용:
  - `@dnd-kit/core`의 `useDraggable` 훅 사용
  - `setNodeRef`, `listeners`, `attributes`를 카드에 바인딩
  - `isDragging` 상태일 때 opacity 0.5

**Step 5.4: DragOverlay**
- 파일: `src/App.tsx`
- 내용:
  - `DragOverlay` 컴포넌트로 드래그 중인 카드 클론 렌더링
  - 클론은 원본과 동일한 스타일, 위치는 마우스 커서 따라감

**검증:**
- 카드를 드래그하면 클론이 생성되고 원본은 반투명
- 다른 분면 위로 가면 배경색 변경
- 드롭 시 새 분면에 카드 이동

---

### Phase 6: 태스크 추가 UI

**Step 6.1: QuickAddInput 컴포넌트**
- 파일: `src/components/QuickAddInput.tsx` (신규 생성)
- 내용:
  - 하단 고정 입력창 (fixed bottom-4)
  - Enter 키로 태스크 생성 (기본 quadrant: 'do_first')
  - 입력 후 자동으로 포커스 유지 및 내용 초기화

**Step 6.2: FAB 버튼**
- 파일: `src/components/FAB.tsx` (신규 생성)
- 내용:
  - Floating Action Button (우하단 고정)
  - Plus 아이콘 (Lucide Plus)
  - 클릭 시 QuickAddInput에 포커스

**Step 6.3: 키보드 단축키**
- 파일: `src/App.tsx`
- 내용:
  - `useEffect`로 `keydown` 이벤트 리스너 등록
  - `C` 키 입력 시 QuickAddInput에 포커스
  - **충돌 방지:** 사용자가 input/textarea에 입력 중일 때는 단축키 무시
    ```typescript
    if (event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement) return;
    ```

**검증:**
- 입력창에서 Enter로 태스크 생성
- FAB 클릭 시 입력창 포커스
- `C` 키로 입력창 포커스

---

### Phase 7: 애니메이션 및 인터랙션

**Step 7.1: Framer Motion 적용**
- 파일: `src/components/TaskCard.tsx`
- 내용:
  - `motion.div`로 카드 래핑
  - **드래그 애니메이션:** @dnd-kit의 `isDragging` 상태를 기반으로 조건부 스타일 적용 (Framer Motion의 `whileDrag`는 @dnd-kit과 충돌하므로 사용하지 않음)
  - 드롭 완료: spring transition (`transition={{ type: 'spring', stiffness: 300, damping: 20 }}`)
  - 완료 처리: `animate={{ scale: [1, 0.95, 1] }}` (spring 애니메이션)

**Step 7.2: 드래그 피드백 애니메이션**
- 파일: `src/components/QuadrantZone.tsx`
- 내용:
  - `isOver` 상태일 때 배경색 transition (duration 0.2s)
  - 미세한 scale 변화 (1.02)

**Step 7.3: 완료 애니메이션**
- 파일: `src/components/TaskCard.tsx`
- 내용:
  - 체크박스 클릭 시 Framer Motion의 spring 애니메이션
  - 카드가 리스트 하단으로 부드럽게 이동 (order 속성 변경)

**검증:**
- 모든 인터랙션에서 부드러운 애니메이션
- 드래그 시 60fps 유지 (Chrome DevTools Performance)

---

### Phase 8: 최종 테스트 및 최적화

**Step 8.1: LocalStorage 동작 검증**
- 태스크 추가/수정/삭제 후 브라우저 새로고침
- 모든 변경사항이 유지되는지 확인
- LocalStorage의 `eisenflow-storage` 키 내용 직접 확인

**Step 8.2: 성능 최적화**
- React DevTools Profiler로 리렌더 분석
- 불필요한 리렌더가 있으면 React.memo, useCallback 적용
- Chrome DevTools Performance로 드래그 시 fps 측정

**Step 8.3: 모바일 터치 테스트**
- 모바일 디바이스 또는 Chrome DevTools 모바일 모드
- 터치 드래그 동작 확인
- 반응형 레이아웃 (768px 이하) 확인

**Step 8.4: 에러 핸들링 검증**
- **LocalStorage quota 초과:**
  - `taskStore.ts`에서 이미 try-catch로 감싸져 있음 확인
  - 수동 테스트: 대량 태스크 생성하여 quota 초과 시나리오 확인
  - 예상 동작: 콘솔 경고 출력, 신규 저장 실패하지만 앱 크래시는 방지
- **JSON parse 실패:**
  - `onRehydrateStorage` 콜백에서 에러 처리 확인
  - 수동 테스트: LocalStorage 값을 임의로 손상시켜 parse 실패 유도
  - 예상 동작: 빈 배열로 초기화되고 샘플 데이터 로드
- **Error Boundary 추가:**
  - 파일: `src/components/ErrorBoundary.tsx` (신규 생성)
  - `App.tsx`에서 메인 UI를 ErrorBoundary로 감싸기
  - 폴백 UI: "데이터 복구" 버튼 (LocalStorage 초기화 후 새로고침)

**검증:**
- 모든 Acceptance Criteria 통과
- 성능 기준 (60fps) 충족
- 모바일 터치 완벽 지원

---

## 위험 요소 및 완화 전략

### 위험 1: 드래그 성능 저하
- **원인:** 대량의 태스크 (100개 이상) 렌더링 시 프레임 드롭
- **완화:** Virtual scrolling 라이브러리 (react-window) 도입 검토
- **대안:** 완료된 태스크를 자동 아카이브하여 활성 태스크 수 제한

### 위험 2: LocalStorage 용량 초과
- **원인:** 태스크가 5-10MB를 초과하면 브라우저 제한에 걸림
- **완화:**
  - 태스크 1만 개 이하로 제한 (약 1MB)
  - 오래된 완료 태스크 자동 삭제 (30일 이상)
  - 사용자에게 export 기능 제공 (JSON 다운로드)

### 위험 3: 모바일 터치 이벤트 충돌
- **원인:** @dnd-kit의 기본 설정이 터치 지연을 유발할 수 있음
- **완화:** `useSensors`에서 `TouchSensor`의 `activationConstraint` 조정

### 위험 4: 브라우저 호환성
- **원인:** `crypto.randomUUID()`가 구형 브라우저에서 미지원
- **완화:** Polyfill 또는 대체 UUID 생성 함수 (nanoid)

---

## MVP 범위 제외 항목 (v2.0 이후 구현 예정)

다음 PRD 기능들은 MVP(v1.0) 범위에서 **명시적으로 제외**되며, 향후 버전에서 구현 예정입니다:

### 1. 분면 내 재정렬 (Intra-Quadrant Reordering)
- **PRD 참조:** US-2 "드롭 위치로 이동"
- **제외 이유:**
  - @dnd-kit/sortable 추가 구현 필요 (복잡도 증가)
  - `order` 필드 동기화 로직 필요
  - MVP에서는 분면 간 이동만으로도 핵심 가치 제공 가능
- **MVP 동작:**
  - 태스크는 `createdAt` 기준으로 자동 정렬 (최신순)
  - 분면 간 이동은 지원, 분면 내 순서 변경은 미지원
- **v2.0 구현 계획:**
  - `@dnd-kit/sortable` 도입
  - 각 `QuadrantZone`에 `SortableContext` 적용
  - `order` 필드 기반 manual 정렬 지원

### 2. 완료 존 드래그 (Drag-to-Complete Zone)
- **PRD 참조:** US-3 "특정 영역(예: 완료 존)으로 드래그 시 완료 처리"
- **제외 이유:**
  - 체크박스 클릭만으로도 완료 처리 UX 충분
  - 추가 Droppable 영역 구현 필요 (화면 공간 사용)
- **MVP 동작:**
  - 카드 내 체크박스 클릭으로만 완료 처리
  - 완료된 태스크는 opacity 0.5 + 취소선 스타일로 표시
- **v2.0 구현 계획:**
  - 하단에 "완료" Droppable 존 추가
  - 드래그 시 자동 완료 처리 및 아카이브 이동

### 3. 휴지통 드래그 삭제 (Drag-to-Trash)
- **PRD 참조:** US-5 "휴지통 아이콘으로 드래그하거나"
- **제외 이유:**
  - 카드 내 삭제 버튼만으로도 삭제 UX 충분
  - 실수로 삭제하는 위험 방지 (드래그는 의도치 않은 동작 유발 가능)
- **MVP 동작:**
  - 카드 내 Trash2 아이콘 버튼으로만 삭제
  - 삭제 시 즉시 제거 (복구 불가)
- **v2.0 구현 계획:**
  - 우하단에 휴지통 Droppable 존 추가
  - 드래그 삭제 지원
  - 삭제 확인 모달 또는 Undo 기능 추가 권장

### MVP 완전성 평가
- **US-1 (빠른 추가):** ✅ 완전 구현 (Quick Add + FAB + 단축키 C)
- **US-2 (드래그 앤 드롭):** ⚠️ 부분 구현 (분면 간 이동만, 분면 내 정렬 제외)
- **US-3 (완료 처리):** ⚠️ 부분 구현 (체크박스만, 드래그 완료 존 제외)
- **US-4 (데이터 영속성):** ✅ 완전 구현 (LocalStorage + persist)
- **US-5 (삭제):** ⚠️ 부분 구현 (버튼만, 드래그 휴지통 제외)

**전체 PRD 커버리지:** 약 70-80% (핵심 가치 제공 충분)

---

## 검증 단계

### 1. 기능 검증
- [ ] 모든 User Stories (US-1 ~ US-5) 수동 테스트
- [ ] 각 Acceptance Criteria 체크리스트 완료

### 2. 성능 검증
- [ ] Chrome DevTools Performance: 드래그 시 60fps 유지
- [ ] React DevTools Profiler: 불필요한 리렌더 0개
- [ ] Lighthouse 점수: Performance 90+ 목표

### 3. 데이터 무결성 검증
- [ ] LocalStorage 데이터 손실 테스트 (브라우저 강제 종료)
- [ ] JSON parse 에러 핸들링 테스트 (LocalStorage 값 임의 변경)

### 4. 사용성 검증
- [ ] 모바일 터치 드래그 테스트 (iOS Safari, Android Chrome)
- [ ] 키보드 단축키 테스트 (C, Enter)
- [ ] 온보딩 샘플 데이터 표시 확인

---

## 파일 구조 (예상)

```
src/
├── App.tsx                    # 메인 앱, DndContext
├── index.css                  # Tailwind + 전역 스타일
├── main.tsx                   # 엔트리 포인트
├── types/
│   └── task.ts               # Task, Quadrant 타입
├── store/
│   └── taskStore.ts          # Zustand 스토어 + persist + 에러 핸들링
├── components/
│   ├── ErrorBoundary.tsx     # React Error Boundary
│   ├── QuadrantZone.tsx      # 분면 컨테이너 (Droppable)
│   ├── TaskCard.tsx          # 태스크 카드 (Draggable)
│   ├── QuickAddInput.tsx     # 하단 입력창
│   └── FAB.tsx               # Floating Action Button
└── utils/
    └── sampleData.ts         # 온보딩 샘플 데이터
```

---

## 타임라인 추정

- **Phase 1-2:** 1-2시간 (프로젝트 초기화 + 스토어)
- **Phase 3-4:** 2-3시간 (UI 레이아웃 + 카드 컴포넌트)
- **Phase 5:** 3-4시간 (드래그 앤 드롭, 가장 복잡)
- **Phase 6:** 1-2시간 (태스크 추가 UI)
- **Phase 7:** 2-3시간 (애니메이션)
- **Phase 8:** 1-2시간 (테스트 및 최적화)

**총 예상 시간:** 10-16시간 (연속 작업 기준)

---

## 참고 자료

- PRD: `prd.md`
- CLAUDE.md: 기술 스택 및 아키텍처 가이드
- @dnd-kit 문서: https://docs.dndkit.com/
- Zustand 문서: https://zustand-demo.pmnd.rs/
- Framer Motion 문서: https://www.framer.com/motion/
