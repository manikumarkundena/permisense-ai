
import React from 'react';
import { useAppStore } from '../store/useAppStore';

export function useNetworkMonitoring() {
  const addSimLog = useAppStore(state => state.addSimLog);

  React.useEffect(() => {
    let originalFetch: typeof window.fetch | null = null;
    try {
      originalFetch = window.fetch;
      // Many modern environments protect the fetch property as read-only
      Object.defineProperty(window, 'fetch', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: async (...args: any[]) => {
          const url = args[0] instanceof Request ? args[0].url : String(args[0]);
          
          if (!url.includes('localhost') && !url.includes('onrender.com') && !url.includes('google.com')) {
            try {
              const hostname = new URL(url).hostname;
              addSimLog({
                timestamp: new Date().toLocaleTimeString(),
                message: `Adversarial Signal: Outbound request to ${hostname}`,
                type: 'WARNING'
              });
            } catch (e) {
              // Ignore invalid URLs
            }
          }
          
          return (originalFetch as any).apply(window, args);
        }
      });
    } catch (e) {
      console.warn("Unable to intercept fetch API - read-only property.");
    }

    const originalOpen = XMLHttpRequest.prototype.open;
    try {
      XMLHttpRequest.prototype.open = function(this: XMLHttpRequest, ...args: any[]) {
        const url = args[1];
        if (typeof url === 'string' && !url.includes('localhost') && !url.includes('onrender.com')) {
          try {
            const hostname = new URL(url).hostname;
            addSimLog({
              timestamp: new Date().toLocaleTimeString(),
              message: `XHR intercept: Data transmission to ${hostname}`,
              type: 'CRITICAL'
            });
          } catch (e) {}
        }
        return originalOpen.apply(this, args as any);
      };
    } catch (e) {
      console.warn("Unable to intercept XMLHttpRequest.");
    }

    return () => {
      if (originalFetch) {
        try {
          Object.defineProperty(window, 'fetch', { value: originalFetch });
        } catch (e) {}
      }
      try {
        XMLHttpRequest.prototype.open = originalOpen;
      } catch (e) {}
    };
  }, [addSimLog]);
}
