import { useAppDispatch } from '@/app/hooks';
import { loadLocalProgress } from '@/features/progress/progress-slice';
import { setLocalProgress } from '@/features/progress/progress-slice';
import {
  loadLocalExcludeIds,
  setLocalExcludeIds,
} from '@/features/testing/testing-slice';
import { useEffect } from 'react';

function useInitializeClientStore() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setLocalProgress(loadLocalProgress()));
    dispatch(setLocalExcludeIds(loadLocalExcludeIds()));
  }, []);
}

export default useInitializeClientStore;
