
export interface MouseEventData {
  x: number;
  y: number;
  t: number;
}

export interface ClickEventData {
  btn: number;
  t: number;
}

export interface KeyboardEventData {
  key: string;
  type: 'keydown' | 'keyup';
  t: number;
}

export interface BehavioralData {
  mouse: MouseEventData[];
  clicks: ClickEventData[];
  keyboard: KeyboardEventData[];
  metadata: {
    startTime: number;
    endTime: number;
    duration: number;
    screenRes: string;
  };
}

export interface DetectionResult {
  prediction: 'Human' | 'Bot';
  confidence: number;
  reasoning?: string;
}

export enum CaptureState {
  IDLE = 'IDLE',
  CAPTURING = 'CAPTURING',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED'
}
