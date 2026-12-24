import type {
  DeliveryScope,
  MotionCase,
  MotionParams,
} from "./motion-registry/types";

export interface ParsedUrlState {
  sceneId: string;
  scope: DeliveryScope;
  params: MotionParams;
  unknownVersion: boolean;
  clampedKeys: string[];
}

export function getDefaultParams(motionCase: MotionCase): MotionParams {
  const defaults: MotionParams = {};
  for (const p of motionCase.params) {
    defaults[p.key] = p.defaultValue;
  }
  return defaults;
}

export function parseUrlState(
  motionCase: MotionCase,
  searchParams: URLSearchParams
): ParsedUrlState {
  const defaults = getDefaultParams(motionCase);
  const versionParam = searchParams.get("v");
  const unknownVersion =
    versionParam !== null && Number(versionParam) !== motionCase.version;

  if (unknownVersion) {
    return {
      sceneId: motionCase.scenes[0].id,
      scope: "motion-only",
      params: defaults,
      unknownVersion: true,
      clampedKeys: [],
    };
  }

  const rawScene = searchParams.get("scene");
  const validScene = motionCase.scenes.some((s) => s.id === rawScene)
    ? (rawScene as string)
    : motionCase.scenes[0].id;

  const rawScope = searchParams.get("scope");
  const scope: DeliveryScope =
    rawScope === "swiss-style" ? "swiss-style" : "motion-only";

  const params: MotionParams = { ...defaults };
  const clampedKeys: string[] = [];

  for (const spec of motionCase.params) {
    const raw = searchParams.get(spec.key);
    if (raw === null) continue;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      clampedKeys.push(spec.key);
      continue;
    }
    const clamped = Math.min(spec.max, Math.max(spec.min, parsed));
    const snapped =
      Math.round((clamped - spec.min) / spec.step) * spec.step + spec.min;
    const finalVal = Number(
      Math.min(spec.max, Math.max(spec.min, snapped)).toFixed(4)
    );
    if (finalVal !== parsed) {
      clampedKeys.push(spec.key);
    }
    params[spec.key] = finalVal;
  }

  return {
    sceneId: validScene,
    scope,
    params,
    unknownVersion: false,
    clampedKeys,
  };
}

export function serializeUrlState(
  motionCase: MotionCase,
  state: {
    sceneId: string;
    scope: DeliveryScope;
    params: MotionParams;
  }
): string {
  const sp = new URLSearchParams();
  sp.set("v", String(motionCase.version));
  sp.set("scene", state.sceneId);
  if (state.scope !== "motion-only") {
    sp.set("scope", state.scope);
  }
  for (const spec of motionCase.params) {
    const val = state.params[spec.key] ?? spec.defaultValue;
    sp.set(spec.key, String(val));
  }
  return sp.toString();
}
