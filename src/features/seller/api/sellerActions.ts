'use server';

import { redirect } from 'next/navigation';

import { ApiError, UNAUTHORIZED_STATUS } from '@/shared/api/apiError';
import { deleteSession, getRefreshToken, saveSession } from '@/shared/api/session';
import { toSessionModel } from '@/shared/api/sessionModel';
import {
  LOGIN_PATH,
  NEXT_PATH_PARAM_NAME,
  WITHDRAWAL_COMPLETE_PATH,
  toSafeNextPath,
} from '@/shared/lib/routes';

import { toSellerFormStateModel, toSellerWithdrawalFormStateModel } from '../model/sellerModel';
import type { SellerFormStateModel, SellerWithdrawalFormStateModel } from '../model/sellerModel';
import { createSeller, postSellerLogin, postSellerLogout, postSellerWithdrawal } from './sellerApi';

const EMAIL_FIELD_NAME = 'email';
const PASSWORD_FIELD_NAME = 'password';

export async function loginSeller(
  _previousState: SellerFormStateModel,
  formData: FormData,
): Promise<SellerFormStateModel> {
  try {
    await startSellerSession(formData);
  } catch (error) {
    return toFailedFormState(formData, error);
  }

  redirect(toSafeNextPath(readText(formData, NEXT_PATH_PARAM_NAME)));
}

export async function signUpSeller(
  _previousState: SellerFormStateModel,
  formData: FormData,
): Promise<SellerFormStateModel> {
  try {
    await createSeller(readCredentials(formData));
    await startSellerSession(formData);
  } catch (error) {
    return toFailedFormState(formData, error);
  }

  redirect(toSafeNextPath(readText(formData, NEXT_PATH_PARAM_NAME)));
}

export async function logoutSeller() {
  const refreshToken = await getRefreshToken();

  try {
    if (refreshToken) {
      await postSellerLogout(refreshToken);
    }
  } finally {
    await deleteSession();
  }

  redirect(LOGIN_PATH);
}

export async function withdrawSeller(
  _previousState: SellerWithdrawalFormStateModel,
  formData: FormData,
): Promise<SellerWithdrawalFormStateModel> {
  try {
    await postSellerWithdrawal(readText(formData, PASSWORD_FIELD_NAME));
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
      redirect(LOGIN_PATH);
    }

    return toSellerWithdrawalFormStateModel(error instanceof ApiError ? error.code : null);
  }

  await deleteSession();
  redirect(WITHDRAWAL_COMPLETE_PATH);
}

async function startSellerSession(formData: FormData) {
  await saveSession(toSessionModel(await postSellerLogin(readCredentials(formData))));
}

function readCredentials(formData: FormData) {
  return {
    email: readText(formData, EMAIL_FIELD_NAME),
    password: readText(formData, PASSWORD_FIELD_NAME),
  };
}

function readText(formData: FormData, fieldName: string) {
  const value = formData.get(fieldName);

  return typeof value === 'string' ? value : '';
}

function toFailedFormState(formData: FormData, error: unknown) {
  return toSellerFormStateModel(
    readText(formData, EMAIL_FIELD_NAME),
    error instanceof ApiError ? error.code : null,
  );
}
