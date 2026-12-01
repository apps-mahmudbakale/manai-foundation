import { handleApiRequest, ApiEnv } from '../../server/edgeApi';

export async function onRequest(context: { request: Request; env: ApiEnv }) {
  return handleApiRequest(context.request, context.env);
}
