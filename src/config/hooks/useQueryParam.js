import { useEffect, useState, useCallback } from "react";

const useQueryParam = (paramName) => {
  const [paramValue, setParamValue] = useState(() => {
    const queryParams = new URLSearchParams(window.location.search);
    return queryParams.get(paramName);
  });

  const handleUrlChange = useCallback(() => {
    const queryParams = new URLSearchParams(window.location.search);
    setParamValue(queryParams.get(paramName));
  }, [paramName]);

  useEffect(() => {
    window.addEventListener("popstate", handleUrlChange);

    const modifyHistoryMethod = (method) => {
      const originalMethod = window.history[method];
      return function (...args) {
        originalMethod.apply(this, args);
        handleUrlChange();
      };
    };

    window.history.pushState = modifyHistoryMethod("pushState");
    window.history.replaceState = modifyHistoryMethod("replaceState");

    return () => {
      window.history.pushState = window.history.pushState.original || window.history.pushState;
      window.history.replaceState = window.history.replaceState.original || window.history.replaceState;
      window.removeEventListener("popstate", handleUrlChange);
    };
  }, [handleUrlChange]);

  return paramValue;
};

export default useQueryParam;
