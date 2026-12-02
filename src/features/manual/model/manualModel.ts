import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import type { components } from '@/shared/api/schema';

type ManualSummaryResponse = components['schemas']['ManualSummaryResponse'];
type ManualResponse = components['schemas']['ManualResponse'];

const SOURCE_URL_PROTOCOLS = ['https:', 'http:'];

export type ManualSituationType = NonNullable<ManualSummaryResponse['situation']>;

export type ManualSummaryModel = {
  situation: ManualSituationType;
  title: string;
  summary: string;
  isReviewed: boolean;
};

export type ManualNoticeModel = {
  title: string;
  body: string;
};

export type ManualSourceModel = {
  name: string;
  url: string;
};

export type ManualModel = ManualSummaryModel & {
  steps: string[];
  notices: ManualNoticeModel[];
  sources: ManualSourceModel[];
};

export type ManualErrorModel = {
  message: string;
  isLoginRequired: boolean;
};

export function toManualSummaryModels(
  responses: ManualSummaryResponse[] | undefined,
): ManualSummaryModel[] {
  return (responses ?? []).flatMap((response) =>
    response.situation === undefined ? [] : [toManualSummaryModel(response.situation, response)],
  );
}

export function toManualModel(response: ManualResponse | undefined): ManualModel {
  if (!response || response.situation === undefined) {
    throw new Error('매뉴얼 상세 응답에 데이터가 없습니다.');
  }

  return {
    ...toManualSummaryModel(response.situation, response),
    steps: response.steps ?? [],
    notices: (response.customerNotices ?? []).map((notice) => ({
      title: notice.title ?? '',
      body: notice.body ?? '',
    })),
    sources: (response.sources ?? []).flatMap((source) =>
      source.url && isSourceURL(source.url)
        ? [{ name: source.name || source.url, url: source.url }]
        : [],
    ),
  };
}

export function toManualErrorModel(error: unknown, fallbackMessage: string): ManualErrorModel {
  if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
    return { message: '로그인한 뒤에 볼 수 있어요.', isLoginRequired: true };
  }

  return { message: fallbackMessage, isLoginRequired: false };
}

function toManualSummaryModel(
  situation: ManualSituationType,
  response: ManualSummaryResponse,
): ManualSummaryModel {
  return {
    situation,
    title: response.title ?? '',
    summary: response.summary ?? '',
    isReviewed: response.isReviewed === true,
  };
}

function isSourceURL(value: string) {
  return URL.canParse(value) && SOURCE_URL_PROTOCOLS.includes(new URL(value).protocol);
}
