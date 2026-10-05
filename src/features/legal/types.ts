export type LegalStatusResponse = {
  userAgreementVersion: string;
  personalDataConsentVersion: string;
  acceptanceRequired: boolean;
};

export type LegalAcceptanceRequest = {
  userAgreementAccepted: boolean;
  userAgreementVersion: string;
  personalDataConsentAccepted: boolean;
  personalDataConsentVersion: string;
};

export type PendingExercise = {
  programId: number;
  exerciseId: number;
};
