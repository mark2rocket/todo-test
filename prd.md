# PRD: EisenFlow - Client-Side Priority Matrix

## 1. Project Overview
* **Project Name:** EisenFlow (The Eisenhower Matrix Todo)
* **Version:** 1.0.0 (MVP)
* **Concept:** 드래그 앤 드롭 기반의 아이젠하워 매트릭스 업무 관리 도구
* **Target User:** 업무의 경중을 시각적으로 정리하고 싶은 프로덕티브 유저
* **Key Strategy:** NO Server, NO DB. 오직 LocalStorage와 React 상태 관리로 구현하는 고성능 인터랙티브 웹 앱.

## 2. Problem & Goal
* **Problem:** 기존의 선형적(Linear) 투두 리스트는 '무엇이 중요한지' 한눈에 파악하기 어렵고, 우선순위 재조정이 번거로움.
* **Goal:**
    * 2x2 매트릭스 UI를 통해 업무의 긴급도와 중요도를 시각화한다.
    * 직관적인 Drag & Drop 경험으로 우선순위 정리를 '놀이'처럼 느끼게 한다.
    * 새로고침 해도 데이터가 날아가지 않는 완벽한 로컬 영속성(Persistence)을 보장한다.

## 3. User Stories & Acceptance Criteria
| ID | User Story | Acceptance Criteria (AC) |
|:---|:---|:---|
| **US-1** | 사용자는 할 일을 빠르게 추가할 수 있어야 한다. | - 하단 또는 중앙의 'Quick Add' 입력창에서 엔터 키로 즉시 생성.<br>- 생성된 카드는 기본적으로 'Inbox(분류 전)' 또는 'Q1'에 배치. |
| **US-2** | 사용자는 드래그 앤 드롭으로 우선순위를 변경할 수 있어야 한다. | - 카드를 집어(OnDragStart) 다른 분면 위로 가져가면 영역이 하이라이트됨.<br>- 놓으면(OnDrop) 해당 분면의 데이터로 속성 변경 및 정렬.<br>- 부드러운 애니메이션 필수. |
| **US-3** | 사용자는 할 일을 완료 처리할 수 있어야 한다. | - 카드 내 체크박스 클릭 또는 특정 영역(예: 완료 존)으로 드래그 시 완료 처리.<br>- 완료된 항목은 시각적으로 흐릿해지거나(Dimmed) 아카이브로 이동. |
| **US-4** | 사용자는 데이터를 잃지 않아야 한다. | - 브라우저를 닫고 다시 열어도 마지막 상태가 그대로 유지되어야 함 (LocalStorage). |
| **US-5** | 사용자는 할 일을 삭제할 수 있어야 한다. | - 휴지통 아이콘으로 드래그하거나, 카드 내 삭제 버튼으로 영구 삭제. |

## 4. Detailed User Flow
1.  **Landing / Dashboard**
    * 앱 실행 시 로컬 스토리지 데이터 로드.
    * 데이터가 없으면 온보딩용 샘플 데이터(Tutorial Cards) 표시.
    * 화면은 4분면(Q1: 긴급&중요, Q2: 중요, Q3: 긴급, Q4: 안 중요)으로 분할됨.
2.  **Task Creation**
    * Floating Action Button (+) 또는 단축키 `C` 누름 -> 모달/입력바 등장.
    * 텍스트 입력 -> `Enter` -> 'Unsorted(분류 안 됨)' 영역 또는 Q1에 카드 생성.
3.  **Organization (The Core)**
    * 사용자가 카드를 클릭 & 드래그.
    * 마우스 포인터가 위치한 분면의 배경색이 미세하게 변경(Interaction Feedback).
    * 드롭 시, 해당 카드는 그 분면의 리스트 최상단 혹은 드롭 위치로 이동.
4.  **Completion**
    * 완료 버튼 클릭 -> 카드가 축소되며 사라지거나, 취소선이 그어지며 리스트 하단으로 이동.

## 5. Functional Requirements

### 5.1 Data Structure (TypeScript Interface)
DB가 없으므로 JSON 구조가 매우 중요함.
```typescript
type Quadrant = 'do_first' | 'schedule' | 'delegate' | 'dont_do';

interface Task {
  id: string; // UUID (crypto.randomUUID())
  content: string;
  quadrant: Quadrant;
  isCompleted: boolean;
  createdAt: number; // Timestamp
  order: number; // For manual sorting within quadrant
}

interface AppState {
  tasks: Task[];
}
```

### 5.2 Core Logic
**LocalStorage Sync:** zustand의 persist 미들웨어를 사용하여 state.tasks가 변경될 때마다 자동 저장.

**Drag & Drop Logic:**
- **Library:** @dnd-kit/core (가볍고 모듈화 잘됨) 추천.
- **DragOverlay:** 드래그 중인 카드는 반투명하게 원래 위치에 잔상을 남기고, 마우스를 따라다니는 클론을 렌더링.
- **onDragEnd:** active.id와 over.id(또는 Droppable Container ID)를 비교하여 quadrant 속성 업데이트.

### 5.3 Technical Constraints
- **No Backend:** 모든 데이터 처리는 클라이언트 브라우저 내에서 해결.
- **Performance:** 렌더링 최적화 (React.memo) 필수. 드래그 시 버벅임 0.1초도 허용 안 함.

## 6. UI/UX Guidelines
**Theme:** 'Cyberpunk Productivity' - Dark Mode Default.
- **Background:** Deep Charcoal (#121212)
- **Accents:** Neon Red (Urgent), Neon Blue (Important), Neon Green (Delegated), Grey (Drop).
- **Typography:** 'Inter' or 'JetBrains Mono' (개발자 친화적 폰트).
- **Card Design:** Glassmorphism (배경 블러 처리된 반투명 카드).
- **Motion:** Framer Motion 활용. 카드가 이동할 때 물리적인 탄성(Spring) 효과 적용.

## 7. Tech Stack Recommendation
- **Core:** React (Vite) - 빠른 초기 세팅 및 HMR
- **State Management:** Zustand - Redux보다 가볍고 보일러플레이트가 적음, Persist 미들웨어 강력 추천
- **Drag & Drop:** @dnd-kit/core, @dnd-kit/sortable - 최신 라이브러리, 모바일 터치 대응 우수
- **Styling:** Tailwind CSS - 빠른 스타일링, 커스텀 디자인 용이
- **Icons:** Lucide React - 깔끔한 SVG 아이콘
- **Animation:** Framer Motion - 드래그 및 완료 인터랙션의 고급스러움 담당
