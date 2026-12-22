// src/app/guide/ia.ts

export type Category = 'Foundation' | 'Component';

// 공란 페이지 | m 모달 | b 바텀시트
export type ViewType = '' | 'm' | 'b';

// 0 대기 | 1 진행 | 2 완료 | 3 보류 | 99 삭제
export type Status = 0 | 1 | 2 | 3 | 99;

interface IaBase {
  url: string;
  status: Status;
  // YY-MM-DD
  completedAt?: string;
  // 줄바꿈은 \n
  note?: string;
}

export interface CommonItem extends IaBase {
  category: Category;
  name: string;
  detail?: string;
}

export interface ScreenItem extends IaBase {
  depth1: string;
  depth2: string;
  depth3: string;
  viewType: ViewType;
}

export type IaItem = CommonItem | ScreenItem;

export const STATUS = {
  ready: 0,
  progress: 1,
  done: 2,
  hold: 3,
  deleted: 99,
} as const satisfies Record<string, Status>;

export const STATUS_LABEL: Record<Status, string> = {
  0: '대기',
  1: '진행',
  2: '완료',
  3: '보류',
  99: '삭제',
};

export const VIEW_TYPE_LABEL: Record<ViewType, string> = {
  '': '페이지',
  m: '모달',
  b: '바텀시트',
};

export function calcStats(items: IaItem[]) {
  const count = (status: Status) =>
    items.filter((item) => item.status === status).length;

  const total = items.length;
  const done = count(STATUS.done);
  const hold = count(STATUS.hold);
  const deleted = count(STATUS.deleted);
  // 보류 · 삭제는 진척률 모수에서 제외
  const target = total - hold - deleted;

  return {
    total,
    ready: count(STATUS.ready),
    progress: count(STATUS.progress),
    done,
    hold,
    deleted,
    rate: target > 0 ? Math.round((done / target) * 100) : 0,
  };
}
