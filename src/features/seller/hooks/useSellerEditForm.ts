import { useActionState, useState } from 'react';

import type { SellerEditResultModel } from '../model/sellerModel';

type SellerEditFormState = SellerEditResultModel & {
  submittedData: FormData | null;
};

const INITIAL_STATE: SellerEditFormState = { errorMessage: null, submittedData: null };

export function useSellerEditForm(save: (formData: FormData) => Promise<SellerEditResultModel>) {
  const [state, formAction, isPending] = useActionState(
    async (_previousState: SellerEditFormState, formData: FormData) => ({
      ...(await save(formData)),
      submittedData: formData,
    }),
    INITIAL_STATE,
  );
  const [openedState, setOpenedState] = useState<SellerEditFormState | null>(null);
  const hasFailed = openedState !== null && openedState !== state && state.errorMessage !== null;

  function toInitialValue(fieldName: string, savedValue: string) {
    const submittedValue = hasFailed ? state.submittedData?.get(fieldName) : null;

    return typeof submittedValue === 'string' ? submittedValue : savedValue;
  }

  return {
    isEditing: openedState === state || hasFailed,
    isPending,
    errorMessage: hasFailed ? state.errorMessage : null,
    formAction,
    toInitialValue,
    startEditing: () => setOpenedState(state),
    cancelEditing: () => setOpenedState(null),
  };
}
