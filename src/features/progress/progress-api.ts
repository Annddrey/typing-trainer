import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const progressApi = createApi({
  reducerPath: 'progressApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Progress'],

  endpoints: (builder) => ({
    getUserProgress: builder.query<ProgramProgress[], void>({
      query: () => '/users/progress',
      transformResponse: (response: { progress: ProgramProgress[] }) =>
        response.progress,
      providesTags: ['Progress'],
    }),

    saveExerciseProgress: builder.mutation<
      void,
      { programId: number; exerciseId: number } & ExerciseProgress
    >({
      query: (payload) => ({
        url: '/users/progress/save',
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['Progress'],
    }),
  }),
});

export const { useGetUserProgressQuery, useSaveExerciseProgressMutation } =
  progressApi;
