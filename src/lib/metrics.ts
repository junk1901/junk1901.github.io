/** 감소율(%). 화면에 나오는 모든 감소율은 이 함수 하나로 계산한다. */
export function reduction(before: number, after: number, digits = 1): number {
  if (!(before > 0)) throw new RangeError('before must be positive');
  return Number((((before - after) / before) * 100).toFixed(digits));
}

/** 0 기준 공통 축에서 차지하는 막대 길이(%). */
export function barWidth(value: number, axisMax: number): number {
  return Math.min(100, Math.max(0, (value / axisMax) * 100));
}

/** 초 → "9분 14초" */
export function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return m ? `${m}분${s ? ` ${s}초` : ''}` : `${s}초`;
}
