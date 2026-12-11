/**
 * Flags on key-rotation safety results.
 * Does not broadcast updateauth. Never paste a private key.
 */

import { validateRotation } from "./rotationEngine";
import type { ChangeWarning, KeyInput, PermissionGraph } from "./types";

export function dangerCount(warnings: ChangeWarning[]): number {
  return warnings.filter((w) => w.level === "danger").length;
}

export function warningCount(warnings: ChangeWarning[]): number {
  return warnings.filter((w) => w.level === "warning").length;
}

/** Empty owner key set is danger. */
export function isEmptyOwnerDanger(
  current: PermissionGraph,
  newKeys: KeyInput[]
): boolean {
  const warnings = validateRotation(current, "owner", newKeys);
  return (
    newKeys.length === 0 &&
    warnings.some(
      (w) => w.level === "danger" && w.message.toLowerCase().includes("removing all owner")
    )
  );
}

/** New keys total weight below the permission threshold. */
export function isWeightBelowThreshold(
  current: PermissionGraph,
  targetPerm: "owner" | "active",
  newKeys: KeyInput[]
): boolean {
  const warnings = validateRotation(current, targetPerm, newKeys);
  return warnings.some(
    (w) =>
      w.level === "danger" &&
      w.message.toLowerCase().includes("below threshold")
  );
}

/** Single key with threshold 1 is a single point of failure (warning). */
export function isSingleKeyThresholdOne(
  current: PermissionGraph,
  targetPerm: "owner" | "active",
  newKeys: KeyInput[]
): boolean {
  const threshold = current.permissions[targetPerm]?.threshold ?? 1;
  return newKeys.length === 1 && threshold === 1;
}

/** True when any danger-level warning is present. */
export function hasDanger(warnings: ChangeWarning[]): boolean {
  return dangerCount(warnings) > 0;
}
