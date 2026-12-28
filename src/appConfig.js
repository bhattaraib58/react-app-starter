import metadata from '../package.json' with { type: 'json' };

const { name, version } = metadata;
const appConfig = {
  app: {
    name,
    version,
    port: Number(import.meta.env.VITE_PORT) || 5173
  },
  baseApiURI: import.meta.env.VITE_API_BASE_URL?.trim() || 'http://0.0.0.0:8080'
};

export default appConfig;
