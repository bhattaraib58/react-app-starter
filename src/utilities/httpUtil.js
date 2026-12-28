import axios from 'axios';

import appConfig from 'appConfig';

// import { getTokenType, getAccessToken } from 'selectors/authSelectors';
// import { localStorageBannerUtil } from 'utilities/localstorageBannerUtil';

const http = axios.create({
  baseURL: appConfig.baseApiURI,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Send a GET request with optional query parameters.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [params={}] - Query parameters appended to the URL.
 * @param {import('axios').ResponseType} [responseType='json'] - Format used to read the response body.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function get(url, params = {}, responseType = 'json') {
  const request = {
    method: 'get',
    url: url,
    params: params,
    responseType
  };

  return http(request);
}

/**
 * Send a POST request with a request body.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [data={}] - Payload sent in the request body.
 * @param {import('axios').AxiosRequestConfig} [requestHeader] - Axios options merged into the request.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function post(url, data = {}, requestHeader) {
  const request = {
    method: 'post',
    url: url,
    data: data,
    ...(requestHeader || {})
  };

  return http(request);
}

/**
 * Send a PUT request with a request body.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [data={}] - Payload sent in the request body.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function put(url, data = {}) {
  const request = {
    method: 'put',
    url: url,
    data: data
  };

  return http(request);
}

/**
 * Send a DELETE request with a request body.
 *
 * @param {string} url - Resource URL or path relative to the API base URL.
 * @param {object} [data={}] - Payload sent in the request body.
 * @returns {Promise<import('axios').AxiosResponse>} The response with its body, status and headers.
 */
export function remove(url, data = {}) {
  const request = {
    method: 'delete',
    data,
    url
  };

  return http(request);
}

/**
 * Check the error received and perform action based on it.
 */
http.interceptors.response.use(
  (response) => response,
  (error) => generateErrorHelper(error)
);

/**
 * Auto adds the bearer token in Authorization Header.
 */
http.interceptors.request.use(
  (config) => {
    // config.headers.Authorization = `${getTokenType()} ${getAccessToken()}`;

    return config;
  },
  (err) => {
    return Promise.reject(err);
  }
);

/**
 * Normalize an Axios failure, giving API messages precedence over status-specific defaults.
 *
 * @param {import('axios').AxiosError} error - Failure received by the response interceptor.
 * @returns {never} Always throws the normalized failure.
 * @throws {object} The error details, original Axios error and HTTP status when available.
 */
export function generateErrorHelper(error) {
  let errorResponse = error?.response || error;
  const status = errorResponse.status;

  if (error?.response?.config?.responseType === 'arraybuffer') {
    // Need to parse the array buffer value to get error response
    try {
      const decodedString = String.fromCharCode.apply(null, new Uint8Array(error?.response?.data));

      errorResponse.data = JSON.parse(decodedString);
    } catch {
      void 0;
    }
  }
  errorResponse = errorResponse?.data || error;

  let errorInfo = {
    errors: errorResponse,
    originalResponse: error,
    status
  };

  switch (errorInfo.status) {
    case 428:
      // We need to set up verification
      // TODO: Open Phone verification set up screen
      errorInfo = {
        ...errorInfo,
        errors: { message: 'Device verification is needed.', errorCode: errorInfo?.errors?.errorCode }
      };
      break;

    case 412:
      // We have verification on the account, let's verify
      // TODO: show verification screen
      errorInfo = {
        ...errorInfo,
        errors: { message: 'Device verification is needed.', errorCode: errorInfo?.errors?.errorCode }
      };
      break;

    case 502:
    case 503:
      errorInfo = {
        ...errorInfo,
        errors: {
          message: 'Trayt is under maintenance. Please try again later.',
          errorCode: errorInfo?.errors?.errorCode
        }
      };
      break;

    case 401:
      errorInfo = { ...errorInfo, errors: { message: 'Please sign in.', errorCode: errorInfo?.errors?.errorCode } };

      // 1999 => Unauthorized! Access Token not found in request
      if (errorResponse?.errorCode === 1999) {
        // const loginLink = getUserLoginLink();

        // localStorageBannerUtil();
        // window.removeEventListener('beforeunload', handlePageRefresh, true);

        // window.location.replace(loginLink);
      }

      break;

    default:
      break;
  }

  // If server sent an error, override it here
  if (errorResponse?.data?.message) {
    errorInfo = {
      ...errorInfo,
      errors: { message: errorResponse.data.message, errorCode: errorResponse.data.errorCode }
    };
  } else if (errorResponse?.data?.error?.message) {
    errorInfo = {
      ...errorInfo,
      errors: { message: errorResponse.data.error.message, errorCode: errorResponse.data.error.errorCode }
    };
  } else if (errorResponse?.message) {
    errorInfo = { ...errorInfo, errors: { message: errorResponse.message, errorCode: errorResponse.errorCode } };
  } else if (errorResponse?.statusText) {
    errorInfo = { ...errorInfo, errors: { message: errorResponse.statusText, errorCode: errorResponse.errorCode } };
  }

  throw errorInfo;
}

/**
 * Replace colon-prefixed placeholders and append truthy query values without URL encoding.
 *
 * @param {string} str - Template containing placeholders such as :id.
 * @param {object|null} params - Case-insensitive placeholder values. Falsy values become empty strings.
 * @param {object} [queries={}] - Query parameters to append to the result.
 * @returns {string} The interpolated string with its optional query string.
 * @throws {TypeError} If the template is not a string.
 *
 * @example
 * interpolate('/users/:id', { id: 42 }, { page: 2 }); // '/users/42?page=2'
 */
export function interpolate(str, params, queries = {}) {
  if (typeof str !== 'string') {
    throw new TypeError('First Argument must be a string');
  }
  let formattedString = str;

  for (const [key, value] of Object.entries(params || {})) {
    const val = value || '';

    formattedString = formattedString.replace(new RegExp(':' + key + '\\b', 'gi'), val.toString());
  }

  if (Object.values(queries).filter((a) => a).length) {
    formattedString += '?';
    Object.entries(queries).forEach(([name, value]) => {
      if (name && value) {
        formattedString += `${name}=${value}&`;
      }
    });
    formattedString = formattedString.slice(0, formattedString.length - 1);
  }

  return formattedString;
}

export { http };
