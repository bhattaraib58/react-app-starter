import endpoints from 'constants/endpoints';

const responses = {
  [endpoints.health]: { data: { status: 'ok' } },
  [endpoints.ready]: { data: { status: 'ready' } },
  [endpoints.test]: { data: [], meta: { source: 'Test' } }
};

export default responses;
