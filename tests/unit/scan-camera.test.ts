/** 003 T9: camera — mã lỗi, vùng khung ngắm, tắt hẳn khi đóng (AC-8, AC-9, AC-13). */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CameraFailure, cameraError, guideSquare, openCamera } from '../../src/lib/scan/camera';

describe('cameraError', () => {
  it('đổi lỗi trình duyệt thành mã dễ hiểu', () => {
    const named = (name: string) => cameraError(Object.assign(new Error(), { name }));
    expect(named('NotAllowedError')).toBe('denied');
    expect(named('NotFoundError')).toBe('none');
    expect(named('NotReadableError')).toBe('busy');
    expect(named('TypeError')).toBe('failed');
    expect(cameraError(new CameraFailure('unsupported'))).toBe('unsupported');
  });
});

describe('guideSquare', () => {
  it('ảnh cùng tỷ lệ với khung', () => {
    expect(guideSquare(1280, 960, 640, 480, 0.6)).toEqual({ x: 352, y: 192, size: 576 });
  });
  it('ảnh dọc phủ khung ngang: tính cả phần bị cắt', () => {
    // 480×640 phủ 640×480 → phóng 4/3; khung ngắm 288 px trên màn hình = 216 px trên ảnh
    const s = guideSquare(480, 640, 640, 480, 0.6);
    expect(s.size).toBeCloseTo(216);
    expect([s.x + s.size / 2, s.y + s.size / 2]).toEqual([240, 320]);
  });
});

describe('openCamera', () => {
  const live = new Set<object>();
  const makeStream = () => {
    const track = { onended: null as null | (() => void), stop: () => live.delete(track) };
    live.add(track);
    return { getTracks: () => [track], track };
  };
  let getUserMedia: ReturnType<typeof vi.fn>;
  let doc: EventTarget & { hidden: boolean };
  let win: EventTarget;
  const video = () => ({ play: async () => {}, srcObject: null }) as unknown as HTMLVideoElement;

  beforeEach(() => {
    live.clear();
    getUserMedia = vi.fn(async () => makeStream());
    doc = Object.assign(new EventTarget(), { hidden: false });
    win = new EventTarget();
    vi.stubGlobal('document', doc);
    vi.stubGlobal('addEventListener', win.addEventListener.bind(win));
    vi.stubGlobal('removeEventListener', win.removeEventListener.bind(win));
    vi.stubGlobal('navigator', {
      mediaDevices: { getUserMedia, enumerateDevices: async () => [{ kind: 'videoinput' }, { kind: 'videoinput' }] },
    });
  });
  afterEach(() => vi.unstubAllGlobals());

  it('mở camera sau, đổi camera, đóng thì tắt hẳn', async () => {
    const v = video();
    const cam = await openCamera(v);
    expect(getUserMedia.mock.calls[0][0].video.facingMode).toEqual({ ideal: 'environment' });
    expect(getUserMedia.mock.calls[0][0].audio).toBe(false);
    expect(cam.canSwitch).toBe(true);
    await cam.switch();
    expect(cam.facing).toBe('user');
    expect(live.size).toBe(1);
    cam.stop();
    expect(live.size).toBe(0);
    expect(v.srcObject).toBeNull();
  });

  it('ẩn tab hoặc rời trang thì tự tắt và báo lại', async () => {
    const onStop = vi.fn();
    await openCamera(video(), onStop);
    doc.hidden = true;
    doc.dispatchEvent(new Event('visibilitychange'));
    expect(live.size).toBe(0);
    await openCamera(video(), onStop);
    win.dispatchEvent(new Event('pagehide'));
    expect(live.size).toBe(0);
    expect(onStop).toHaveBeenCalledTimes(2);
  });

  it('đóng trong lúc chờ cấp quyền: camera vừa mở bị tắt ngay', async () => {
    let grant!: () => void;
    getUserMedia.mockImplementation(() => new Promise((ok) => (grant = () => ok(makeStream()))));
    const abort = new AbortController();
    const opening = openCamera(video(), undefined, abort.signal);
    abort.abort();
    grant();
    await expect(opening).rejects.toBeInstanceOf(CameraFailure);
    expect(live.size).toBe(0);
  });

  it('từ chối quyền, không hỗ trợ', async () => {
    getUserMedia.mockRejectedValue(Object.assign(new Error(), { name: 'NotAllowedError' }));
    await expect(openCamera(video())).rejects.toMatchObject({ code: 'denied' });
    vi.stubGlobal('navigator', {});
    await expect(openCamera(video())).rejects.toMatchObject({ code: 'unsupported' });
  });

  it('không mở được camera kia thì quay lại camera cũ', async () => {
    const cam = await openCamera(video());
    getUserMedia.mockRejectedValueOnce(Object.assign(new Error(), { name: 'NotFoundError' }));
    await cam.switch();
    expect(cam.facing).toBe('environment');
    expect(live.size).toBe(1);
  });
});
