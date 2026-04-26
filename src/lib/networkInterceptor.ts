
export function setupNetworkInterceptor(onIntercept: (log: string) => void) {
  const originalFetch = window.fetch;
  try {
    Object.defineProperty(window, 'fetch', {
      configurable: true,
      enumerable: true,
      writable: true,
      value: async (...args: any[]) => {
        const url = args[0] instanceof Request ? args[0].url : String(args[0]);
        
        // Ignore internal app calls or specific analytics if needed
        if (!url.includes('localhost') && !url.includes('onrender.com')) {
          try {
            onIntercept(`Outbound request detected to ${new URL(url).hostname}`);
          } catch (e) {}
        }
        
        return (originalFetch as any).apply(window, args);
      }
    });
  } catch (e) {
    console.warn("Unable to intercept fetch API - read-only property.");
  }

  // Also intercept XHR for broader coverage
  const originalOpen = XMLHttpRequest.prototype.open;
  try {
    XMLHttpRequest.prototype.open = function(this: XMLHttpRequest, ...args: any[]) {
      const url = args[1];
      if (typeof url === 'string' && !url.includes('localhost') && !url.includes('onrender.com')) {
        try {
          onIntercept(`XHR connection established: ${new URL(url).hostname}`);
        } catch (e) {}
      }
      return originalOpen.apply(this, args as any);
    };
  } catch (e) {
    console.warn("Unable to intercept XMLHttpRequest.");
  }
}
