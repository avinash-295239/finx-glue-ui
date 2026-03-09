import React, { useRef, useEffect } from 'react';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

export default function SwaggerViewer({ url, token, onClose }) {
  const swaggerRef = useRef();

  useEffect(() => {
    // Inject CSS to hide the Authorize button
    const style = document.createElement('style');
    style.innerHTML = '.swagger-ui .auth-wrapper, .swagger-ui .authorize { display: none !important; }';
    document.head.appendChild(style);
    return () => { document.head.removeChild(style); };
  }, []);

  useEffect(() => {
    // Wait for Swagger UI to mount, then set the token
    const interval = setInterval(() => {
      const ui = swaggerRef.current && swaggerRef.current.getSwaggerUI && swaggerRef.current.getSwaggerUI();
      if (ui && token) {
        ui.preauthorizeApiKey && ui.preauthorizeApiKey('Authorization', `Bearer ${token}`);
        ui.preauthorizeApiKey && ui.preauthorizeApiKey('bearer', `Bearer ${token}`);
        clearInterval(interval);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [token]);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: '#fff', zIndex: 1000, overflow: 'auto' }}>
      <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 32, zIndex: 1100, fontSize: 18, padding: '8px 18px', borderRadius: 6, background: '#f66', color: '#fff', border: 'none', cursor: 'pointer' }}>Close</button>
      <SwaggerUI
        url={url}
        docExpansion="none"
        deepLinking={true}
        requestInterceptor={req => {
          if (token) {
            req.headers['Authorization'] = `Bearer ${token}`;
          }
          return req;
        }}
        ref={swaggerRef}
      />
    </div>
  );
}
