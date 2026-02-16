# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**EisenFlow** - 아이젠하워 매트릭스(Eisenhower Matrix) 기반의 드래그 앤 드롭 투두 앱.

### Core Architecture Principles

1. **Client-Only Architecture**: 백엔드 없이 LocalStorage와 React 상태 관리만으로 구현
2. **Zero Latency Interactions**: 드래그 앤 드롭 시 0.1초 이상의 지연 불허
3. **Data Persistence**: 브라우저를 닫아도 모든 데이터가 LocalStorage에 영속적으로 보존

### Tech Stack

- **Framework**: React 18+ with Vite (빠른 HMR과 개발 경험 최적화)
- **State Management**: Zustand with persist middleware (LocalStorage 자동 동기화)
- **Drag & Drop**: @dnd-kit/core, @dnd-kit/sortable (모바일 터치 지원)
- **Styling**: Tailwind CSS (Cyberpunk 테마 구현)
- **Animation**: Framer Motion (물리 기반 spring 애니메이션)
- **Icons**: Lucide React
- **TypeScript**: 필수 (타입 안정성 보장)

## Data Structure

### Core Types

```typescript
type Quadrant = 'do_first' | 'schedule' | 'delegate' | 'dont_do';

interface Task {
  id: string;              // crypto.randomUUID()
  content: string;
  quadrant: Quadrant;
  isCompleted: boolean;
  createdAt: number;       // Unix timestamp
  order: number;           // 각 quadrant 내 정렬 순서
}

interface AppState {
  tasks: Task[];
}
```

### Quadrant Mapping

- `do_first` (Q1): 긴급 & 중요 - Neon Red accent
- `schedule` (Q2): 중요 (긴급하지 않음) - Neon Blue accent
- `delegate` (Q3): 긴급 (중요하지 않음) - Neon Green accent
- `dont_do` (Q4): 긴급하지도 중요하지도 않음 - Grey accent

## State Management Strategy

### Zustand Store Structure

```typescript
// 모든 상태 변경은 자동으로 LocalStorage에 persist됨
const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      addTask: (content: string, quadrant: Quadrant) => { /* ... */ },
      moveTask: (taskId: string, newQuadrant: Quadrant) => { /* ... */ },
      toggleComplete: (taskId: string) => { /* ... */ },
      deleteTask: (taskId: string) => { /* ... */ },
      reorderTasks: (quadrant: Quadrant, newOrder: Task[]) => { /* ... */ }
    }),
    {
      name: 'eisenflow-storage',  // LocalStorage key
    }
  )
);
```

### Performance Requirements

- **React.memo**: 모든 Task 카드 컴포넌트에 적용 (불필요한 리렌더 방지)
- **useCallback**: 드래그 핸들러와 이벤트 핸들러에 필수 적용
- **Virtual Scrolling**: 100개 이상의 태스크가 있을 경우 고려

## Drag & Drop Implementation

### @dnd-kit Setup

1. **DndContext**: 최상위 앱 레벨에 설정
2. **Droppable**: 각 quadrant가 하나의 droppable container
3. **Draggable**: 각 Task 카드
4. **DragOverlay**: 드래그 중인 카드의 클론 렌더링 (원본은 반투명 처리)

### onDragEnd Handler Logic

```typescript
function handleDragEnd(event: DragEndEvent) {
  const { active, over } = event;

  if (!over) return;

  const taskId = active.id as string;
  const newQuadrant = over.id as Quadrant;  // over.id = quadrant name

  moveTask(taskId, newQuadrant);
}
```

## UI/UX Guidelines

### Theme: Cyberpunk Productivity

- **Background**: `#121212` (Deep Charcoal)
- **Typography**: Inter 또는 JetBrains Mono
- **Card Style**: Glassmorphism (backdrop-blur + 반투명 배경)
- **Animations**: Framer Motion의 spring physics 사용

### Color Accents

```css
/* Tailwind config에 추가 */
colors: {
  neon: {
    red: '#FF073A',      // Q1: Do First
    blue: '#00D9FF',     // Q2: Schedule
    green: '#39FF14',    // Q3: Delegate
    grey: '#6B7280'      // Q4: Don't Do
  }
}
```

### Interaction Feedback

- 드래그 시작: 카드가 약간 scale up (1.05)
- 드래그 중: 드롭 가능 영역의 배경색 미세 변경
- 드롭 완료: spring 애니메이션으로 제자리 정착
- 완료 처리: 취소선 + opacity 감소 (0.5) + 리스트 하단 이동

## Development Commands

### Project Initialization

```bash
# Vite + React + TypeScript 프로젝트 생성
npm create vite@latest . -- --template react-ts

# 필수 의존성 설치
npm install zustand @dnd-kit/core @dnd-kit/sortable framer-motion lucide-react

# Tailwind CSS 설정
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Run & Build

```bash
npm run dev        # 개발 서버 (http://localhost:5173)
npm run build      # 프로덕션 빌드
npm run preview    # 빌드 결과 미리보기
```

## Key Implementation Notes

### LocalStorage 동기화 주의사항

- Zustand의 `persist` 미들웨어가 모든 상태 변경을 자동으로 LocalStorage에 저장
- 브라우저 용량 제한 (5-10MB): 태스크 1만 개 이하로 제한하거나 아카이브 기능 구현 고려
- JSON.stringify/parse 비용: 대규모 데이터셋에서는 debounce 적용 고려

### Drag & Drop 성능

- DragOverlay를 사용하여 원본 카드의 리렌더를 최소화
- `useSensors` 설정으로 모바일 터치 지연(delay) 조정
- 드래그 중에는 불필요한 애니메이션 disable

### 초기 데이터

- LocalStorage에 데이터가 없으면 온보딩용 샘플 태스크 3-5개 자동 생성
- 샘플 태스크는 각 quadrant의 의미를 설명하는 내용 포함

## Critical Requirements

1. **No Backend**: API 호출, 서버 연동 코드 절대 금지
2. **Performance First**: 드래그 시 60fps 유지 필수
3. **Data Integrity**: LocalStorage 손실 방지를 위한 에러 핸들링 필수
4. **Mobile Support**: 터치 이벤트 완벽 지원 (드래그 앤 드롭 포함)

## Reference

전체 요구사항은 `prd.md` 참조.
