// Structured application error hierarchy with safe HTTP error codes.

/** Supported standardized API error codes. */
export type FaultCode =
  | 'BAD_REQUEST'
  | 'NOT_FOUND'
  | 'OPSEC_BLOCKED'
  | 'RATE_LIMITED'
  | 'GEMINI_UNAVAILABLE'
  | 'INTERNAL';

/**
 * Domain/service error mapped centrally by globalErrorHandler into { error: { code, message } }.
 */
export class ServiceFault extends Error {
  /** HTTP status code returned to the client. */
  public readonly statusCode: number;

  /** Stable machine-readable fault code. */
  public readonly code: FaultCode;

  /**
   * Creates a typed ServiceFault.
   * @param statusCode HTTP status code.
   * @param code Machine-readable fault code.
   * @param message Safe human-readable message.
   */
  public constructor(statusCode: number, code: FaultCode, message: string) {
    super(message);
    this.name = 'ServiceFault';
    this.statusCode = statusCode;
    this.code = code;
  }

  /**
   * Creates a 400 Bad Request fault.
   * @param message Validation or bad-input error message.
   */
  public static badRequest(message: string): ServiceFault {
    return new ServiceFault(400, 'BAD_REQUEST', message);
  }

  /**
   * Creates a 400 OPSEC-blocked fault for operational/classified/PII input.
   * @param message Civilian-welfare scope reminder.
   */
  public static opsecBlocked(message: string): ServiceFault {
    return new ServiceFault(400, 'OPSEC_BLOCKED', message);
  }

  /**
   * Creates a 404 Not Found fault.
   * @param message Resource-not-found description.
   */
  public static notFound(message: string): ServiceFault {
    return new ServiceFault(404, 'NOT_FOUND', message);
  }

  /**
   * Creates a 502 upstream AI unavailability fault.
   * @param message Sanitized availability message.
   */
  public static geminiUnavailable(message: string): ServiceFault {
    return new ServiceFault(502, 'GEMINI_UNAVAILABLE', message);
  }
}
