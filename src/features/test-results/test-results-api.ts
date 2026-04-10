import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const testResultsApi = createApi({
  reducerPath: 'testResultsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/users/test-results' }),
  tagTypes: ['TestResult'],
  endpoints: (builder) => ({
    getTestResults: builder.query<
      TestResultResponse[],
      { layoutId: number; size?: number; from?: string; to?: string }
    >({
      query: (params) => ({ url: '', params }),
      providesTags: (result, error, { layoutId }) => [
        { type: 'TestResult', id: layoutId },
        { type: 'TestResult', id: 'LIST' },
      ],
    }),
    saveTestResult: builder.mutation<void, TestResult>({
      query: (body) => ({ url: '', method: 'POST', body }),
      invalidatesTags: (result, error, { layoutId }) => [
        { type: 'TestResult', id: layoutId },
      ],
    }),
  }),
});

export const { useGetTestResultsQuery, useSaveTestResultMutation } =
  testResultsApi;
