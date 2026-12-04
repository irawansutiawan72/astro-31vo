import { useEffect, useRef, useState } from "react";
import type { Language } from "@/contexts/LanguageContext";

const GOOGLE_CLIENT_ID =
  "671247982933-b08s3havshvpnf1mhs1dm5iimm6s341l.apps.googleusercontent.com";
const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";

type GoogleCredentialResponse = {
  credential: string;
};

type GoogleAccountsId = {
  initialize: (config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
  }) => void;
  renderButton: (
    element: HTMLElement,
    options: {
      type: "standard";
      theme: "outline" | "filled_blue" | "filled_black";
      size: "large" | "medium" | "small";
      text: "signin_with";
      shape: "rectangular";
      width?: number;
      logo_alignment?: "left" | "center";
      locale?: string;
    },
  ) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleAccountsId } };
    __numatikGoogleScriptPromise?: Promise<void>;
  }
}

const languageLocale: Record<Language, string> = {
  id: "id",
  en: "en",
  "ms-MY": "ms",
  ja: "ja",
  "zh-CN": "zh-CN",
  ru: "ru",
};

const copy = {
  id: {
    heading: "Verifikasi akun Google",
    instruction: "Masuk dengan akun Google sebelum memulai try out.",
    ready: "Akun Google terverifikasi siap digunakan.",
    signIn: "Masuk dengan Google",
    loading: "Memuat tombol login Google…",
    error: "Login Google tidak dapat dimuat. Periksa koneksi lalu coba lagi.",
  },
  en: {
    heading: "Google account verification",
    instruction: "Sign in with Google before starting the try out.",
    ready: "Your verified Google account is ready.",
    signIn: "Sign in with Google",
    loading: "Loading Google sign-in…",
    error: "Google sign-in could not load. Check your connection and try again.",
  },
  "ms-MY": {
    heading: "Pengesahan akaun Google",
    instruction: "Log masuk dengan Google sebelum memulakan try out.",
    ready: "Akaun Google yang disahkan sedia digunakan.",
    signIn: "Log masuk dengan Google",
    loading: "Memuatkan log masuk Google…",
    error: "Log masuk Google tidak dapat dimuatkan. Periksa sambungan dan cuba lagi.",
  },
  ja: {
    heading: "Googleアカウント認証",
    instruction: "試験を始める前にGoogleでログインしてください。",
    ready: "認証済みのGoogleアカウントを使用できます。",
    signIn: "Googleでログイン",
    loading: "Googleログインを読み込んでいます…",
    error: "Googleログインを読み込めません。接続を確認して再試行してください。",
  },
  "zh-CN": {
    heading: "Google 账号验证",
    instruction: "开始考试前请使用 Google 登录。",
    ready: "已验证的 Google 账号可以使用。",
    signIn: "使用 Google 登录",
    loading: "正在加载 Google 登录…",
    error: "无法加载 Google 登录。请检查网络后重试。",
  },
  ru: {
    heading: "Проверка аккаунта Google",
    instruction: "Войдите через Google перед началом экзамена.",
    ready: "Подтверждённый аккаунт Google готов к использованию.",
    signIn: "Войти через Google",
    loading: "Загрузка входа через Google…",
    error: "Не удалось загрузить вход через Google. Проверьте подключение и повторите попытку.",
  },
} satisfies Record<
  Language,
  {
    heading: string;
    instruction: string;
    ready: string;
    signIn: string;
    loading: string;
    error: string;
  }
>;

const loadGoogleScript = () => {
  if (window.google?.accounts?.id) return Promise.resolve();
  if (window.__numatikGoogleScriptPromise)
    return window.__numatikGoogleScriptPromise;

  const promise = new Promise<void>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${GOOGLE_SCRIPT_URL}"]`,
    );
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener(
        "error",
        () => reject(new Error("Google sign-in script failed to load.")),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = GOOGLE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error("Google sign-in script failed to load."));
    };
    document.head.appendChild(script);
  });
  window.__numatikGoogleScriptPromise = promise;
  void promise.catch(() => {
    if (window.__numatikGoogleScriptPromise === promise) {
      window.__numatikGoogleScriptPromise = undefined;
    }
  });
  return promise;
};

type GoogleSignInButtonProps = {
  language: Language;
  signedIn: boolean;
  onCredential: (credential: string) => void;
  onError: (error: Error) => void;
};

export const GoogleSignInButton = ({
  language,
  signedIn,
  onCredential,
  onError,
}: GoogleSignInButtonProps) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const credentialHandlerRef = useRef(onCredential);
  const errorHandlerRef = useRef(onError);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    credentialHandlerRef.current = onCredential;
    errorHandlerRef.current = onError;
  }, [onCredential, onError]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    void loadGoogleScript()
      .then(() => {
        if (cancelled || !buttonRef.current || !window.google?.accounts?.id)
          return;
        buttonRef.current.replaceChildren();
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: ({ credential }) => {
            if (credential) credentialHandlerRef.current(credential);
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });
        window.google.accounts.id.renderButton(buttonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "signin_with",
          shape: "rectangular",
          width: Math.min(360, Math.max(260, buttonRef.current.clientWidth || 360)),
          logo_alignment: "left",
          locale: languageLocale[language],
        });
        setLoading(false);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setLoading(false);
        setLoadError(true);
        errorHandlerRef.current(
          error instanceof Error ? error : new Error("Google sign-in failed."),
        );
      });

    return () => {
      cancelled = true;
    };
  }, [language]);

  const labels = copy[language];
  return (
    <div className="rounded-2xl border border-border bg-background/50 p-4">
      <div className="mb-3">
        <p className="text-xs font-bold">{labels.heading}</p>
        <p className="mt-1 text-[11px] leading-5 opacity-70">
          {signedIn ? labels.ready : labels.instruction}
        </p>
      </div>
      <div
        ref={buttonRef}
        aria-label={labels.signIn}
        className={signedIn ? "pointer-events-none opacity-60" : "min-h-10"}
      />
      {loading && !signedIn && (
        <p className="mt-2 text-[11px] opacity-60">{labels.loading}</p>
      )}
      {loadError && (
        <p role="alert" className="mt-2 text-[11px] text-destructive">
          {labels.error}
        </p>
      )}
    </div>
  );
};
