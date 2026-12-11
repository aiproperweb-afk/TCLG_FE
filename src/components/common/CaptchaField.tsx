"use client";

import { RefreshCw } from "lucide-react";
import { useCallback, useEffect, useImperativeHandle, useState, type Ref } from "react";

export type CaptchaValue = { token: string; answer: string };
export type CaptchaHandle = { reset: () => void };

type Props = {
  onChange: (value: CaptchaValue) => void;
  inputClassName?: string;
  labelClassName?: string;
  ref?: Ref<CaptchaHandle>;
};

/** Self-hosted captcha: image from /api/captcha, answer typed by the visitor. */
export function CaptchaField({ onChange, inputClassName, labelClassName, ref }: Props) {
  const [challenge, setChallenge] = useState<{ token: string; image: string } | null>(null);
  const [answer, setAnswer] = useState("");
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setChallenge(null);
    setAnswer("");
    setFailed(false);
    try {
      const res = await fetch("/api/captcha", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setChallenge(await res.json());
    } catch {
      setFailed(true);
    }
  }, []);

  useImperativeHandle(ref, () => ({ reset: () => void load() }), [load]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    onChange({ token: challenge?.token ?? "", answer });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge, answer]);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="cf-captcha" className={labelClassName}>
        Security check
      </label>
      <div className="flex items-center gap-3">
        <div className="flex h-[58px] w-[170px] shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-[#f3f4f1]">
          {challenge ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={challenge.image} alt="Captcha: type the characters you see" width={170} height={58} />
          ) : (
            <span className="text-xs text-black/60">{failed ? "Couldn't load" : "Loading…"}</span>
          )}
        </div>
        <button
          type="button"
          onClick={() => void load()}
          aria-label="Get a new captcha"
          className="grid size-10 shrink-0 place-items-center rounded-full bg-black/10 text-black transition hover:bg-black/20"
        >
          <RefreshCw className="size-4" />
        </button>
      </div>
      <input
        id="cf-captcha"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type the characters shown"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        maxLength={5}
        className={inputClassName}
      />
    </div>
  );
}
