import { useEffect, useRef } from "react";
import { defaultTheme } from "@/app/styles/theme/default";

const { ease } = defaultTheme;

export const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Quem já está na tela, ou acima dela, nasce pronto. Só espera a rolagem quem ainda está abaixo. */
const isBelow = (element: Element) => element.getBoundingClientRect().top > window.innerHeight;

/** Chama "enter" uma vez para cada alvo, quando ele aparece na tela. */
function watch(targets: Element[], enter: (target: Element) => void) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        enter(target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );

  targets.forEach((target) => observer.observe(target));
  return () => observer.disconnect();
}

/** Anima um alvo, que fica na primeira cena até a animação começar. */
export function move(target: Element, frames: Keyframe[], options: KeyframeAnimationOptions) {
  return target.animate(frames, { easing: ease.soft, fill: "backwards", ...options });
}

/** Posição do item na linha da grade, para os vizinhos entrarem um depois do outro. */
export function columnOf(item: HTMLElement) {
  const siblings = Array.from(item.parentElement?.children ?? []) as HTMLElement[];
  return siblings.filter(({ offsetTop, offsetLeft }) => offsetTop === item.offsetTop && offsetLeft < item.offsetLeft).length;
}

/**
 * Anima cada item que "selector" encontra dentro do elemento, quando ele aparece na tela.
 * O HTML chega completo: sem JavaScript, ou com movimento reduzido, nada fica escondido.
 */
export function useReveal<T extends HTMLElement>(selector: string, animate: (target: HTMLElement) => Animation[]) {
  const root = useRef<T>(null);

  useEffect(() => {
    if (!root.current || isCalm()) return;

    const waiting = new Map<Element, Animation[]>();
    for (const target of root.current.querySelectorAll<HTMLElement>(selector)) {
      if (isBelow(target)) waiting.set(target, animate(target));
    }

    const all = Array.from(waiting.values()).flat();
    all.forEach((animation) => animation.pause());

    const unwatch = watch(Array.from(waiting.keys()), (target) => waiting.get(target)?.forEach((animation) => animation.play()));
    const finish = () => all.forEach((animation) => animation.finish());
    window.addEventListener("beforeprint", finish);

    return () => {
      unwatch();
      window.removeEventListener("beforeprint", finish);
      all.forEach((animation) => animation.cancel());
    };
  }, [selector, animate]);

  return root;
}

/** Faz as animações em CSS do elemento começarem do início quando ele aparece na tela. */
export function useRestartWhenSeen<T extends HTMLElement>() {
  const root = useRef<T>(null);

  useEffect(() => {
    if (!root.current || isCalm() || !isBelow(root.current)) return;

    return watch([root.current], (target) => {
      target.getAnimations({ subtree: true }).forEach((animation) => {
        animation.currentTime = 0;
      });
    });
  }, []);

  return root;
}

/** Vai de "from" a "to" conforme a pessoa rola, e termina antes de o elemento chegar ao meio da tela. */
export function useScrollProgress<T extends HTMLElement>(from: Keyframe, to: Keyframe) {
  const root = useRef<T>(null);
  const frames = useRef([from, to]);

  useEffect(() => {
    const element = root.current;
    if (!element || isCalm() || !isBelow(element)) return;

    const animation = move(element, frames.current, { duration: 1, easing: "linear", fill: "both" });
    animation.pause();

    const update = () => {
      const progress = (window.innerHeight * 0.9 - element.getBoundingClientRect().top) / (window.innerHeight * 0.42);
      animation.currentTime = Math.min(1, Math.max(0, progress));
    };
    const finish = () => {
      animation.currentTime = 1;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("beforeprint", finish);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("beforeprint", finish);
      animation.cancel();
    };
  }, []);

  return root;
}
