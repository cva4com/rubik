/**
 * Camera và ảnh có sẵn cho phần quét cube (003, T9, AC-8/9/13).
 *
 * Riêng tư: camera chỉ mở khi gọi `openCamera` (sau khi người dùng bấm nút), khung hình chỉ nằm trong bộ nhớ,
 * không lưu và không gửi đi. Camera tắt khi gọi `stop`, khi ẩn tab hoặc rời trang.
 */
import type { Pixels, Square } from './colors';

/**
 * unsupported: trình duyệt / trang không cho dùng camera · denied: bị từ chối quyền · none: không có camera
 * busy: ứng dụng khác đang dùng · failed: lỗi khác
 */
export type CameraError = 'unsupported' | 'denied' | 'none' | 'busy' | 'failed';
export type Facing = 'environment' | 'user';

export class CameraFailure extends Error {
  constructor(readonly code: CameraError) {
    super(`Camera: ${code}`);
    this.name = 'CameraFailure';
  }
}

export function cameraError(e: unknown): CameraError {
  if (e instanceof CameraFailure) return e.code;
  switch ((e as { name?: string } | null)?.name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'denied';
    case 'NotFoundError':
    case 'OverconstrainedError':
      return 'none';
    case 'NotReadableError':
    case 'AbortError':
      return 'busy';
    default:
      return 'failed';
  }
}

export interface Camera {
  readonly facing: Facing;
  /** Có từ 2 camera trở lên thì mới nên hiện nút "Đổi camera". */
  readonly canSwitch: boolean;
  /** Đổi camera trước / sau. */
  switch(): Promise<void>;
  /** Tắt hẳn camera; gọi nhiều lần cũng được. */
  stop(): void;
}

/**
 * Mở camera (ưu tiên camera sau) và chiếu lên `video`. Lỗi thì ném `CameraFailure`.
 * `onStop` được gọi khi camera tự tắt vì ẩn tab, rời trang hoặc bị hệ thống ngắt.
 */
export async function openCamera(video: HTMLVideoElement, onStop?: () => void, signal?: AbortSignal): Promise<Camera> {
  const media = navigator.mediaDevices as MediaDevices | undefined;
  if (!media?.getUserMedia) throw new CameraFailure('unsupported');
  let stream: MediaStream | null = null;
  let facing: Facing = 'environment';
  let canSwitch = false;
  let closed = false;

  const release = () => {
    for (const track of stream?.getTracks() ?? []) {
      track.onended = null;
      track.stop();
    }
    stream = null;
    video.srcObject = null;
  };
  const stop = () => {
    if (closed) return;
    closed = true;
    release();
    document.removeEventListener('visibilitychange', onHide);
    removeEventListener('pagehide', autoStop);
    signal?.removeEventListener('abort', stop);
  };
  const autoStop = () => {
    if (closed) return;
    stop();
    onStop?.();
  };
  const onHide = () => {
    if (document.hidden) autoStop();
  };

  async function start(want: Facing) {
    // Nhiều điện thoại không mở được camera thứ hai khi camera kia còn chạy
    release();
    const got = await media!.getUserMedia({
      audio: false,
      video: { facingMode: { ideal: want }, width: { ideal: 1280 }, height: { ideal: 960 } },
    });
    if (closed) {
      // Người dùng đã đóng trong lúc chờ cấp quyền: không để đèn camera sáng
      for (const track of got.getTracks()) track.stop();
      throw new CameraFailure('failed');
    }
    stream = got;
    facing = want;
    for (const track of got.getTracks()) track.onended = autoStop;
    video.muted = true;
    video.playsInline = true;
    video.srcObject = got;
    await video.play();
  }

  document.addEventListener('visibilitychange', onHide);
  addEventListener('pagehide', autoStop);
  signal?.addEventListener('abort', stop);
  try {
    if (signal?.aborted) throw new CameraFailure('failed');
    await start(facing);
    const devices = await media.enumerateDevices().catch(() => []);
    canSwitch = devices.filter((d) => d.kind === 'videoinput').length > 1;
  } catch (e) {
    stop();
    throw new CameraFailure(cameraError(e));
  }

  return {
    get facing() {
      return facing;
    },
    get canSwitch() {
      return canSwitch;
    },
    async switch() {
      if (closed) return;
      const before = facing;
      try {
        await start(before === 'environment' ? 'user' : 'environment');
      } catch (e) {
        if (closed) return;
        // Không mở được camera kia thì quay lại camera cũ
        try {
          await start(before);
        } catch {
          stop();
          throw new CameraFailure(cameraError(e));
        }
      }
    },
    stop,
  };
}

/**
 * Khung ngắm trên màn hình ứng với vùng nào của ảnh gốc, khi ảnh được phủ kín khung hiển thị (`object-fit: cover`)
 * và khung ngắm là hình vuông ở giữa, cạnh bằng `guide` × cạnh ngắn của khung hiển thị.
 */
export function guideSquare(srcW: number, srcH: number, boxW: number, boxH: number, guide: number): Square {
  const scale = Math.max(boxW / srcW, boxH / srcH);
  const size = (guide * Math.min(boxW, boxH)) / scale;
  return { x: (srcW - size) / 2, y: (srcH - size) / 2, size };
}

const SAMPLE = 240;

/** Cắt vùng khung ngắm, thu nhỏ rồi lấy điểm ảnh. */
export function grab(source: CanvasImageSource, square: Square): { pixels: Pixels; square: Square } {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SAMPLE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(source, square.x, square.y, square.size, square.size, 0, 0, SAMPLE, SAMPLE);
  return { pixels: ctx.getImageData(0, 0, SAMPLE, SAMPLE), square: { x: 0, y: 0, size: SAMPLE } };
}

/** Mở ảnh có sẵn, đúng chiều xoay của máy ảnh. Tệp không phải ảnh thì ném lỗi. */
export function openImage(file: Blob): Promise<ImageBitmap> {
  return createImageBitmap(file, { imageOrientation: 'from-image' });
}
