import {PROLOGUE_EVENTS} from '../story/handoff.js?v=completion-notice-1';
// Author-supplied opening narration. This is not presented as a scripture quote.
export const PROLOGUE_VERSION='completion-notice-1';
export const PROLOGUE_LOCALE='zh-Hant';
export const PROLOGUE_PARAGRAPHS=Object.freeze(PROLOGUE_EVENTS.map(event=>event.text));
export const PROLOGUE_UI=Object.freeze({
 label:'故事序章',enterMenu:'點一下進入選單',
 readingHint:'可上下捲動閱讀，讀完後進入選單',
});
export const PROLOGUE_TIMING=Object.freeze({pixelsPerSecond:44,minDurationMs:30000,maxDurationMs:45000,edgeGapPx:24,followthroughMs:350});
