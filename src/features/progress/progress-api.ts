import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const progressApi = createApi({
  reducerPath: 'progressApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api/users/progress' }),
  tagTypes: ['Progress'],

  endpoints: (builder) => ({
    getUserProgress: builder.query<ProgramProgress[], void>({
      query: () => '',
      transformResponse: (response: { progress: ProgramProgress[] }) =>
        response.progress,
      providesTags: ['Progress'],
    }),

    saveExerciseProgress: builder.mutation<
      void,
      { programId: number; exerciseId: number } & ExerciseProgress
    >({
      query: (payload) => ({
        url: '',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Progress'],
    }),

    resolveProgress: builder.mutation<void, ProgressResolveRequest>({
      query: (body) => ({
        url: '/resolve',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Progress'],
    }),
  }),
});

export const {
  useGetUserProgressQuery,
  useSaveExerciseProgressMutation,
  useResolveProgressMutation,
} = progressApi;
