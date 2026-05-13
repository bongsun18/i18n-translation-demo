# 🌐 React i18n 번역 JSON 구조 완벽 가이드

## 1. 개요: 왜 번역 구조가 중요한가?

`use-translation.tsx` 훅으로 다국어를 지원하려면, 언어팩(`ko/translation.json`, `en/translation.json`)의 **JSON 구조**가 프로젝트 전체의 유지보수성을 결정한다.

초기에는 "그냥 키-값으로 넣으면 되지?"라고 생각하기 쉽지만, 프로젝트가 커지면:

- **같은 의미의 키가 여러 이름으로 존재** (`btn.confirm` vs `common.confirm` vs `modal.confirmBtn`)
- **번역 누락**이 어디서 발생했는지 추적 불가
- **새로운 페이지 추가 시** 어디에 키를 넣어야 할지 모름
- **영어↔한국어 키가 서로 다르게 정렬**되어 비교 불가

이 가이드에서는 **4가지 구조 패턴**을 비교하고, 실무에서 가장 추천하는 **Nested 구조**를 깊이 있게 다룬다.

---

## 2. 번역 JSON 구조 패턴 4가지

### 패턴 1: Flat (평면 구조)

```json
{
  "auth.login.title": "로그인",
  "auth.login.email": "이메일",
  "auth.login.password": "비밀번호",
  "auth.login.submit": "로그인",
  "auth.login.error.invalidCredentials": "이메일 또는 비밀번호가 올바르지 않습니다",
  "auth.signup.title": "회원가입",
  "common.confirm": "확인",
  "common.cancel": "취소"
}
```

**장점:**
- 모든 키가 고유 → 충돌 없음
- 검색이 쉬움 (`"auth.login"` 검색으로 관련 키 일괄 조회)
- i18next 등 라이브러리와 호환성 좋음

**단점:**
- 접두어 중복으로 JSON이 길어짐
- 계층 구조가 눈에 보이지 않아 가독성 낮음
- 네임스페이스 관리가 전적으로 문자열에 의존

**언제 쓰나?** 키가 100개 미만인 소규모 프로젝트

---

### 패턴 2: Nested (중첩 구조) ✅ 추천

```json
{
  "common": {
    "confirm": "확인",
    "cancel": "취소",
    "save": "저장",
    "delete": "삭제",
    "error": "오류가 발생했습니다"
  },
  "auth": {
    "login": {
      "title": "로그인",
      "email": "이메일",
      "password": "비밀번호",
      "submit": "로그인하기",
      "error": {
        "invalidCredentials": "이메일 또는 비밀번호가 올바르지 않습니다",
        "emailRequired": "이메일을 입력해주세요"
      }
    },
    "signup": {
      "title": "회원가입",
      "name": "이름",
      "email": "이메일",
      "password": "비밀번호"
    }
  },
  "modal": {
    "deleteConfirm": {
      "title": "삭제 확인",
      "message": "정말 삭제하시겠습니까?",
      "confirm": "삭제",
      "cancel": "취소"
    }
  },
  "validation": {
    "required": "{{field}}은(는) 필수 항목입니다",
    "minLength": "{{field}}은(는) 최소 {{min}}자 이상이어야 합니다"
  }
}
```

**사용:**
```tsx
t("auth.login.title")        // "로그인"
t("auth.login.error.invalidCredentials")  // "이메일 또는 비밀번호가 올바르지 않습니다"
t("validation.minLength", { field: "비밀번호", min: 8 })
// "비밀번호는 최소 8자 이상이어야 합니다"
```

**장점:**
- 📐 **구조가 명확** — JSON 자체가 도메인 구조를 보여줌
- 🔍 **범위가 명확** — `auth.login.*`은 로그인 페이지 관련 번역
- 🛠️ **유지보수 용이** — 새 페이지 추가 시 해당 섹션에만 추가
- ✅ **영어/한국어 키가 동일 구조** → 비교 검증 쉬움
- 🧩 **보간법(Interpolation)과 궁합 좋음** — `{{field}}`, `{{count}}`

**단점:**
- 깊이가 3-4단계 이상이면 키가 길어짐
- TypeScript 타입 추론이 복잡해질 수 있음

**언제 쓰나?** 중소형~대형 프로젝트, **대부분의 경우 추천**

---

### 패턴 3: File-per-Page (페이지별 파일 분리)

```
locales/
├── ko/
│   ├── common.json       ← 공통 (버튼, 에러 메시지 등)
│   ├── auth.json         ← 인증 관련
│   ├── home.json         ← 홈 페이지
│   ├── settings.json     ← 설정 페이지
│   └── modal.json        ← 모달 관련
└── en/
    ├── common.json
    ├── auth.json
    ├── home.json
    ├── settings.json
    └── modal.json
```

```json
// locales/ko/auth.json
{
  "login": {
    "title": "로그인",
    "email": "이메일",
    "password": "비밀번호"
  }
}
```

**사용:**
```tsx
const { t } = useTranslation("auth");
t("login.title");  // 네임스페이스로 분리
```

**장점:**
- 📦 **코드 스플리팅** — 필요한 번역만 로드
- 🧹 **관심사 분리** — 페이지별 독립 관리
- 👥 **팀 협업** — 파일별 담당자 분배 가능

**단점:**
- 📁 **파일 수 증가** — 10개 페이지면 20개 JSON (ko+en)
- 🔑 **키 중복 가능** — `common.confirm`과 `auth.confirm`이 같은 값
- 🔄 **공통 키 관리** — common에 뭘 넣을지 기준이 모호해질 수 있음

**언제 쓰나?** 대규모 프로젝트, 번역 키가 500개 이상, 번역 파일 지연 로딩이 필요한 경우

---

### 패턴 4: Hybrid (혼합 구조) ✅ 대규모 추천

```
locales/
├── ko/
│   ├── common.json       ← 전역 공통 (버튼, 에러, 네비게이션)
│   ├── validation.json   ← 유효성 검사 메시지
│   ├── pages/
│   │   ├── home.json
│   │   ├── auth.json
│   │   ├── settings.json
│   │   └── dashboard.json
│   └── components/
│       ├── modal.json
│       └── table.json
└── en/
    ├── common.json
    ├── validation.json
    ├── pages/
    │   ├── home.json
    │   ├── auth.json
    │   ├── settings.json
    │   └── dashboard.json
    └── components/
        ├── modal.json
        └── table.json
```

**핵심 원칙:**
1. **`common.json`** — 어디서든 쓰이는 글로벌 번역 (버튼, 에러, 네비게이션)
2. **`validation.json`** — 폼 유효성 검사 메시지 (재사용성 높음)
3. **`pages/`** — 페이지 전용 번역
4. **`components/`** — 재사용 컴포넌트 전용 번역

**장점:**
- 두 패턴의 장점을 결합
- common은 즉시 로드, pages는 지연 로드 가능
- 구조가 명확하고 확장성 좋음

**단점:**
- 초기 설정이 복잡
- 네임스페이스 관리 규칙 필요

**언제 쓰나?** 엔터프라이즈급 대규모 프로젝트

---

## 3. 실전 구조 설계 가이드

### 3.1 네이밍 컨벤션

```jsonc
// ✅ 좋은 예: 기능별 그룹핑
{
  "auth": {              // 기능 (Feature)
    "login": {           // 페이지 (Page)
      "title": "로그인",  // 요소 (Element)
      "error": {          // 상태 (State)
        "invalidCredentials": "..."
      }
    }
  }
}

// ❌ 나쁜 예: UI 타입별 그룹핑
{
  "buttons": {
    "loginSubmit": "로그인",
    "signupSubmit": "가입하기",
    "deleteConfirm": "삭제"
  },
  "titles": {
    "login": "로그인",
    "signup": "회원가입"
  }
}
```

**규칙: Feature > Page > Element > State**

```
{기능}.{페이지}.{요소}
{기능}.{페이지}.{상태}.{에러코드}

예시:
auth.login.title
auth.login.error.invalidCredentials
modal.deleteConfirm.title
validation.required
common.confirm
```

### 3.2 보간법 (Interpolation) 패턴

```json
{
  "validation": {
    "required": "{{field}}은(는) 필수 항목입니다",
    "minLength": "{{field}}은(는) 최소 {{min}}자 이상이어야 합니다",
    "maxLength": "{{field}}은(는) 최대 {{max}}자까지 입력 가능합니다",
    "range": "{{field}}은(를) {{min}}~{{max}} 사이로 입력해주세요"
  },
  "notification": {
    "unreadCount": "읽지 않은 메시지가 {{count}}개 있습니다",
    "unreadCount_one": "읽지 않은 메시지가 1개 있습니다",
    "lastLogin": "{{name}}님이 마지막으로 로그인한 지 {{days}}일 지났습니다"
  }
}
```

**사용:**
```tsx
t("validation.required", { field: "이메일" })
// "이메일은(는) 필수 항목입니다"

t("validation.minLength", { field: "비밀번호", min: 8 })
// "비밀번호는 최소 8자 이상이어야 합니다"
```

### 3.3 복수형 (Pluralization) 처리

한국어는 복수형이 영어만큼 복잡하지 않지만, 영어 팩에서는 필수:

```json
// en/translation.json
{
  "notification": {
    "unreadCount": "You have {{count}} unread messages",
    "unreadCount_one": "You have 1 unread message",
    "unreadCount_zero": "No unread messages"
  }
}

// ko/translation.json
{
  "notification": {
    "unreadCount": "읽지 않은 메시지가 {{count}}개 있습니다"
  }
}
```

### 3.4 공통 vs 페이지 전용 구분 기준

| 구분 | common.json | pages/*.json |
|------|------------|-------------|
| 네비게이션 | ✅ | |
| 버튼 라벨 (확인, 취소) | ✅ | |
| 에러 메시지 | ✅ | |
| 로딩 상태 | ✅ | |
| 폼 유효성 검사 | ✅ (validation.json) | |
| 특정 페이지 제목 | | ✅ |
| 특정 페이지 설명 | | ✅ |
| 컴포넌트 내부 텍스트 | | ✅ (components/*.json) |

---

## 4. useTranslation 훅 구현 패턴

### 4.1 기본 구현

```tsx
// hooks/use-translation.tsx
"use client";

import { createContext, useContext, useState, useCallback, useMemo } from "react";
import { Locale, translations, defaultLocale, TranslationKey } from "@/i18n";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

// 중첩 키 조회
function getNestedValue(obj: Record<string, unknown>, key: string): string {
  const value = key.split(".").reduce<unknown>((acc, k) => {
    if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[k];
    return undefined;
  }, obj);
  return typeof value === "string" ? value : key;
}

// 보간법
function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params) return template;
  return Object.entries(params).reduce(
    (str, [k, v]) => str.replace(new RegExp(`\\{\\{${k}\\}\\}`, "g"), String(v)),
    template
  );
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>) => {
      const translation = getNestedValue(
        translations[locale] as unknown as Record<string, unknown>,
        key
      );
      return interpolate(translation, params);
    },
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useTranslation must be used within <I18nProvider>");
  return ctx;
}
```

### 4.2 TypeScript 타입 안전성

```tsx
// i18n/index.ts
import ko from "./locales/ko/translation.json";

// 중첩 키를 문자열 경로로 변환하는 타입
type NestedKeys<T> = T extends object
  ? { [K in keyof T & string]: T[K] extends object
      ? `${K}` | `${K}.${NestedKeys<T[K]>}`
      : `${K}`
    }[keyof T & string]
  : never;

export type TranslationKey = NestedKeys<typeof ko>;

// 이제 t() 함수가 키를 자동완성!
// t("auth.login.title") ✅ 자동완성
// t("auth.login.nonexistent") ❌ 타입 에러
```

---

## 5. 주요 오픈소스 프로젝트 번역 구조 사례

### 5.1 next-intl (중첩 구조)

```
messages/
├── en.json
└── ko.json
```

```json
// en.json — next-intl 공식 예제
{
  "IndexPage": {
    "title": "Hello world!",
    "description": "This is the index page."
  },
  "Navigation": {
    "home": "Home",
    "about": "About"
  }
}
```

→ **페이지명을 최상위 키로 사용**하는 것이 특징. next-intl은 중첩 구조만 지원.

### 5.2 Cal.com (파일 분리 + 중첩)

```
packages/core/locales/
├── en/
│   ├── common.json
│   ├── auth.json
│   ├── booking.json
│   └── ...
└── ko/
    ├── common.json
    ├── auth.json
    ├── booking.json
    └── ...
```

→ **대규모 SaaS**는 파일 분리 + 중첩 구조를 조합해서 사용.

### 5.3 Vercel Dashboard (next-intl 기반)

```json
// 중첩 구조 + 페이지별 최상위 키
{
  "dashboard": {
    "title": "Dashboard",
    "welcome": "Welcome back, {{name}}!"
  },
  "settings": {
    "title": "Settings",
    "theme": "Theme",
    "language": "Language"
  }
}
```

→ **기능(Feature)별 최상위 키** + 중첩 구조.

---

## 6. 구조 선택 결정 트리

```
프로젝트 규모?
├── 소형 (키 < 100개)
│   └── ✅ Flat 또는 단일 Nested JSON
│
├── 중형 (키 100~500개)
│   └── ✅ 단일 Nested JSON (translation.json)
│       └── Feature > Page > Element 계층
│
└── 대형 (키 500개+)
    └── ✅ Hybrid (common.json + pages/*.json + components/*.json)
        └── 각 파일은 Nested 구조
        └── common은 즉시 로드, 나머지는 지연 로드
```

---

## 7. 베스트 프랙티스 요약

| # | 규칙 | 이유 |
|---|------|------|
| 1 | **Feature > Page > Element > State** 순으로 네이밍 | 관심사별로 자연스럽게 그룹핑 |
| 2 | **common은 전역 공통만** | 버튼, 에러, 로딩 등 어디서든 쓰이는 것만 |
| 3 | **보간법은 `{{variable}}`** 사용 | 동적 값 주입 |
| 4 | **영어/한국어 JSON 구조를 항상 동일하게 유지** | 번역 누락 방지 |
| 5 | **빈 문자열("")보다는 영어 키를 fallback으로** | 번역 누락 시 최소한 영어로 보임 |
| 6 | **복수형은 `_one`, `_zero`, `_other` 접미사** | i18next 표준 |
| 7 | **키에 UI 타입(button, label)을 포함하지 않기** | 같은 텍스트가 버튼/타이틀로 재사용될 수 있음 |
| 8 | **3단계 이상 중첩하지 않기** | `auth.login.error.invalidCredentials`까진 OK, 그 이상은 파일 분리 검토 |

---

## 8. 데모 & 코드

- **🔗 라이브 데모:** https://i18n-translation-demo.vercel.app
- **🔗 GitHub:** https://github.com/bongsun18/i18n-translation-demo

데모에서 언어 전환, 보간법, 중첩 구조를 직접 체험해볼 수 있습니다.