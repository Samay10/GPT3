import { useCallback, useEffect, useRef, useState } from 'react';

export const REPORTS_STATUS = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
  error: 'error',
};

export default function useReports(fetchReports) {
  const fetchRef = useRef(fetchReports);
  const isMountedRef = useRef(false);
  const [status, setStatus] = useState(REPORTS_STATUS.idle);
  const [reports, setReports] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRef.current = fetchReports;
  }, [fetchReports]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const load = useCallback(async () => {
    if (isMountedRef.current) {
      setStatus(REPORTS_STATUS.loading);
      setError(null);
    }

    try {
      const result = await fetchRef.current();
      if (!isMountedRef.current) return;
      setReports(Array.isArray(result) ? result : []);
      setStatus(REPORTS_STATUS.success);
    } catch (caught) {
      if (!isMountedRef.current) return;
      setReports([]);
      setError(caught);
      setStatus(REPORTS_STATUS.error);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return {
    status,
    reports,
    error,
    refetch: load,
  };
}
