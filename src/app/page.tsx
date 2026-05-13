"use client";

import { useTranslation } from "@/hooks/use-translation";
import { useState } from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  const { t, locale } = useTranslation();
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Hero */}
      <header className="pt-16 pb-8 px-4 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
          {t("home.title")}
        </h1>
        <p className="text-slate-400 text-lg mb-6">{t("home.subtitle")}</p>
        <LanguageSwitcher />
        <p className="text-slate-500 text-sm mt-3">
          {t("home.currentLanguage")}
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4 pb-24 space-y-12">
        {/* Pattern Comparison */}
        <section className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            📋 번역 JSON 구조 패턴 비교
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="px-4 py-3 text-left text-slate-300">패턴</th>
                  <th className="px-4 py-3 text-left text-slate-300">구조</th>
                  <th className="px-4 py-3 text-left text-slate-300">장점</th>
                  <th className="px-4 py-3 text-left text-slate-300">단점</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                <tr className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-medium text-blue-400">
                    Flat (평면)
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    <code className="text-xs bg-slate-700 px-1.5 py-0.5 rounded">
                      "auth.login.title"
                    </code>
                  </td>
                  <td className="px-4 py-3 text-green-400 text-xs">
                    키가 고유, 검색 쉬움
                  </td>
                  <td className="px-4 py-3 text-red-400 text-xs">
                    접두어 중복, 가독성 낮음
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/50 bg-blue-500/10">
                  <td className="px-4 py-3 font-medium text-blue-400">
                    Nested (중첩) ✅
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    <code className="text-xs bg-slate-700 px-1.5 py-0.5 rounded">
                      {"auth: { login: { title } }"}
                    </code>
                  </td>
                  <td className="px-4 py-3 text-green-400 text-xs">
                    구조적, 범위 명확, 유지보수 ↑
                  </td>
                  <td className="px-4 py-3 text-red-400 text-xs">
                    깊이 제한 고려 필요
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-medium text-blue-400">
                    File-per-Page
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    <code className="text-xs bg-slate-700 px-1.5 py-0.5 rounded">
                      pages/home.json
                    </code>
                  </td>
                  <td className="px-4 py-3 text-green-400 text-xs">
                    코드 스플리팅, 지연 로딩
                  </td>
                  <td className="px-4 py-3 text-red-400 text-xs">
                    파일 수 증가, 키 중복 가능
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/50">
                  <td className="px-4 py-3 font-medium text-blue-400">
                    Hybrid (혼합)
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    <code className="text-xs bg-slate-700 px-1.5 py-0.5 rounded">
                      common + pages/*
                    </code>
                  </td>
                  <td className="px-4 py-3 text-green-400 text-xs">
                    두 패턴의 장점 결합
                  </td>
                  <td className="px-4 py-3 text-red-400 text-xs">
                    구조가 복잡해질 수 있음
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Live Demo — Common */}
        <section className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold mb-4">
            🌐 공통 번역 (common)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(["confirm", "cancel", "save", "delete", "edit", "close", "loading", "error"] as const).map((key) => (
              <div
                key={key}
                className="bg-slate-700/50 rounded-xl p-3 text-center"
              >
                <p className="text-xs text-slate-500 mb-1">common.{key}</p>
                <p className="font-medium">{t(`common.${key}`)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Demo — Auth */}
        <section className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold mb-4">
            🔐 인증 번역 (auth.login)
          </h2>
          <div className="bg-slate-900/50 rounded-xl p-4 max-w-sm mx-auto">
            <h3 className="text-lg font-semibold mb-4 text-center">
              {t("auth.login.title")}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400">
                  {t("auth.login.email")}
                </label>
                <input
                  type="email"
                  className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
                  placeholder={t("auth.login.email")}
                />
              </div>
              <div>
                <label className="text-xs text-slate-400">
                  {t("auth.login.password")}
                </label>
                <input
                  type="password"
                  className="w-full mt-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
                  placeholder={t("auth.login.password")}
                />
              </div>
              <p className="text-xs text-blue-400 cursor-pointer hover:underline">
                {t("auth.login.forgotPassword")}
              </p>
              <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition-colors">
                {t("auth.login.submit")}
              </button>
              <p className="text-xs text-center text-slate-500">
                {t("auth.login.signupLink")}
              </p>
            </div>
          </div>
        </section>

        {/* Live Demo — Interpolation */}
        <section className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold mb-4">
            🔢 보간법 (Interpolation)
          </h2>
          <p className="text-slate-400 text-sm mb-4">
            <code className="bg-slate-700 px-1.5 py-0.5 rounded text-xs">
              {"{{변수명}}"}
            </code>{" "}
            문법으로 동적 값을 주입합니다.
          </p>
          <div className="space-y-3">
            <div className="bg-slate-900/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-1">
                t(&quot;counter.count&quot;, {"{ count }"})
              </p>
              <p className="text-lg font-medium">
                {t("counter.count", { count })}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCount((c) => c - 1)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors"
              >
                {t("counter.decrement")}
              </button>
              <button
                onClick={() => setCount(0)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm transition-colors"
              >
                {t("counter.reset")}
              </button>
              <button
                onClick={() => setCount((c) => c + 1)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm transition-colors"
              >
                {t("counter.increment")}
              </button>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-1">
                t(&quot;validation.required&quot;, {"{ field: &quot;이메일&quot; }"})
              </p>
              <p className="text-sm">{t("validation.required", { field: locale === "ko" ? "이메일" : "Email" })}</p>
            </div>
            <div className="bg-slate-900/50 rounded-xl p-4">
              <p className="text-xs text-slate-500 mb-1">
                t(&quot;validation.minLength&quot;, {"{ field, min }"})
              </p>
              <p className="text-sm">
                {t("validation.minLength", {
                  field: locale === "ko" ? "비밀번호" : "Password",
                  min: 8,
                })}
              </p>
            </div>
          </div>
        </section>

        {/* JSON Structure Preview */}
        <section className="bg-slate-800/60 rounded-2xl p-6 border border-slate-700">
          <h2 className="text-xl font-bold mb-4">
            📐 현재 적용된 구조 (Nested)
          </h2>
          <pre className="bg-slate-900 rounded-xl p-4 text-xs text-slate-300 overflow-x-auto">
{`// src/i18n/locales/ko/translation.json
{
  "common": {
    "confirm": "확인",
    "cancel": "취소",
    "save": "저장",
    "error": "오류가 발생했습니다"
  },
  "auth": {
    "login": {
      "title": "로그인",
      "email": "이메일",
      "password": "비밀번호",
      "error": {
        "invalidCredentials": "이메일 또는 비밀번호가 올바르지 않습니다"
      }
    }
  },
  "validation": {
    "required": "{{field}}은(는) 필수 항목입니다",
    "minLength": "{{field}}은(는) 최소 {{min}}자 이상이어야 합니다"
  }
}

// 사용: t("auth.login.title")
// 결과: "로그인"

// 보간법: t("validation.minLength", { field: "비밀번호", min: 8 })
// 결과: "비밀번호는 최소 8자 이상이어야 합니다"`}
          </pre>
        </section>
      </main>
    </div>
  );
}