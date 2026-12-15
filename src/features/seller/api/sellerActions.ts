'use server';

import { refresh } from 'next/cache';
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

import {
  CURRENT_PASSWORD_FIELD_NAME,
  NEW_PASSWORD_FIELD_NAME,
  toChangedSellerPasswordFormStateModel,
  toFailedSellerEditResultModel,
  toSellerFormStateModel,
  toSellerPasswordFormStateModel,
  toSellerWithdrawalFormStateModel,
} from '../model/sellerModel';
import type {
  SellerEditResultModel,
  SellerFormStateModel,
  SellerPasswordFormStateModel,
  SellerWithdrawalFormStateModel,
} from '../model/sellerModel';
import {
  createSeller,
  postSellerLogin,
  postSellerLogout,
  postSellerWithdrawal,
  updateSellerBusiness,
  updateSellerPassword,
  updateSellerProfile,
} from './sellerApi';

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

export async function saveSellerProfile(formData: FormData) {
  return saveSellerEdit(() => updateSellerProfile({ name: readText(formData, 'name') }));
}

export async function saveSellerBusiness(formData: FormData) {
  return saveSellerEdit(() =>
    updateSellerBusiness({
      businessName: readText(formData, 'businessName'),
      businessRegistrationNumber: readText(formData, 'businessRegistrationNumber'),
      mailOrderSalesNumber: readText(formData, 'mailOrderSalesNumber'),
      ecommerceBusinessCode: readText(formData, 'ecommerceBusinessCode'),
    }),
  );
}

export async function changeSellerPassword(
  _previousState: SellerPasswordFormStateModel,
  formData: FormData,
): Promise<SellerPasswordFormStateModel> {
  try {
    const tokens = await updateSellerPassword({
      currentPassword: readText(formData, CURRENT_PASSWORD_FIELD_NAME),
      newPassword: readText(formData, NEW_PASSWORD_FIELD_NAME),
    });

    await saveSession(toSessionModel(tokens));
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
      redirect(LOGIN_PATH);
    }

    return toSellerPasswordFormStateModel(error instanceof ApiError ? error.code : null);
  }

  return toChangedSellerPasswordFormStateModel();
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

async function saveSellerEdit(save: () => Promise<void>): Promise<SellerEditResultModel> {
  try {
    await save();
  } catch (error) {
    if (error instanceof ApiError && error.status === UNAUTHORIZED_STATUS) {
      redirect(LOGIN_PATH);
    }

    return toFailedSellerEditResultModel(error instanceof ApiError ? error.code : null);
  }

  refresh();

  return { errorMessage: null };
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
