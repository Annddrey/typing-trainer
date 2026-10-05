import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  LegalAcceptanceRequest,
  LegalStatusResponse,
} from '@/features/legal/types';

export const legalApi = createApi({
  reducerPath: 'legalApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/legal' }),
  tagTypes: ['LegalStatus'],

  endpoints: (builder) => ({
    getLegalStatus: builder.query<LegalStatusResponse, void>({
      query: () => '/status',
      providesTags: ['LegalStatus'],
    }),
    acceptLegalDocuments: builder.mutation<void, LegalAcceptanceRequest>({
      query: (payload) => ({
        url: '/acceptances',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['LegalStatus'],
    }),
  }),
});

export const { useGetLegalStatusQuery, useAcceptLegalDocumentsMutation } =
  legalApi;
