/// <reference types="cordova" />

import type { ErrorCode, LiveUpdateError } from './definitions';

const SERVICE_NAME = 'LiveUpdate';

export function exec<T = void>(
  action: string,
  args: unknown[] = [],
): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    cordova.exec(
      (result: T) => resolve(result),
      payload => reject(createError(payload)),
      SERVICE_NAME,
      action,
      args,
    );
  });
}

function createError(
  payload: string | { message: string; code?: ErrorCode },
): LiveUpdateError {
  if (typeof payload === 'string') {
    return new Error(payload);
  }
  const error: LiveUpdateError = new Error(payload.message);
  if (payload.code) {
    error.code = payload.code;
  }
  return error;
}
