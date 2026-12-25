// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/smithy-client";

import { ControlPlaneServiceServiceException as __BaseException } from "./ControlPlaneServiceServiceException";
import type {
  BreakingMetricsConflictDetail,
  StudioConflictDetail,
  ValidationLoss,
  ValidationRefusal,
} from "./models_0";

/**
 * Returned with HTTP 500 when the service fails unexpectedly. The message is a
 * fixed, generic description; the underlying cause is logged, never returned.
 * @public
 */
export class InternalServerError extends __BaseException {
  readonly name = "InternalServerError" as const;
  readonly $fault = "server" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InternalServerError, __BaseException>) {
    super({
      name: "InternalServerError",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, InternalServerError.prototype);
  }
}

/**
 * Returned with HTTP 503 when the service, or a required dependency (including
 * one it needs to handle the request safely), is temporarily unavailable. For
 * example, a create that
 * carries a `clientToken` fails closed with this error when the retry-safety
 * store cannot be reached, rather than risk running the create twice. Retry
 * the request (with the same `clientToken`) after a backoff.
 * @public
 */
export class ServiceUnavailableError extends __BaseException {
  readonly name = "ServiceUnavailableError" as const;
  readonly $fault = "server" as const;
  $retryable = {};
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ServiceUnavailableError, __BaseException>) {
    super({
      name: "ServiceUnavailableError",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, ServiceUnavailableError.prototype);
  }
}

/**
 * Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with
 * `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises
 * the modelled type, and `code` stays the reason.
 * @public
 */
export class ValidationError extends __BaseException {
  readonly name = "ValidationError" as const;
  readonly $fault = "client" as const;
  /**
   * For a refused definition (a metric or segment save, or a request the schema refuses): the typed refusal
   * code, for example `schema_validation`, `not_in_enum` or `unsupported_syntax`.
   * @public
   */
  code?: string | undefined;

  /**
   * The RFC 6901 JSON pointer of the offending element in the request body; empty for the whole body.
   * @public
   */
  path?: string | undefined;

  /**
   * The identifier of the grammar or admission rule that failed, for example `fragment.filter.param-declared`.
   * @public
   */
  rule?: string | undefined;

  /**
   * For an Ossie import of another tool's file that would lose items: every item that would not
   * be stored, so a client can show them before it imports again with acceptLosses.
   * @public
   */
  losses?: ValidationLoss[] | undefined;

  /**
   * For a refused metric-record import: every error, each naming its record and field.
   * @public
   */
  refusals?: ValidationRefusal[] | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ValidationError, __BaseException>) {
    super({
      name: "ValidationError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ValidationError.prototype);
    this.code = opts.code;
    this.path = opts.path;
    this.rule = opts.rule;
    this.losses = opts.losses;
    this.refusals = opts.refusals;
  }
}

/**
 * Returned with HTTP 403 when the caller lacks permission to perform the requested operation.
 * @public
 */
export class AccessDeniedError extends __BaseException {
  readonly name = "AccessDeniedError" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AccessDeniedError, __BaseException>) {
    super({
      name: "AccessDeniedError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AccessDeniedError.prototype);
  }
}

/**
 * Returned with HTTP 409 when a request conflicts with the current state of the resource, such as a duplicate.
 * @public
 */
export class ConflictError extends __BaseException {
  readonly name = "ConflictError" as const;
  readonly $fault = "client" as const;
  /**
   * The conflict's machine-readable reason, when the operation names one: the governed deletes answer
   * `in_use` (another governed object references it), and UpdateMetric answers `kind_mismatch` (the body would
   * turn a stored fragment metric into raw SQL, and the request did not send `view=models`).
   * @public
   */
  code?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ConflictError, __BaseException>) {
    super({
      name: "ConflictError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ConflictError.prototype);
    this.code = opts.code;
  }
}

/**
 * Returned with HTTP 404 when the requested resource does not exist.
 * @public
 */
export class NotFoundError extends __BaseException {
  readonly name = "NotFoundError" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NotFoundError, __BaseException>) {
    super({
      name: "NotFoundError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

/**
 * Returned with HTTP 409 when the Ontology designer refuses a request in the current state of the
 * draft, the proposal or the namespace. The engine sends it in its FastAPI error wrapper, so the
 * fields are under `detail`: `\{"detail": \{"code": "DraftConflict", "message": "...", "revision": 7\}\}`.
 * Each operation lists the codes it can return.
 * @public
 */
export class StudioConflictError extends __BaseException {
  readonly name = "StudioConflictError" as const;
  readonly $fault = "client" as const;
  /**
   * The refusal: its code, its message and the fields that go with the code.
   * @public
   */
  detail: StudioConflictDetail | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<StudioConflictError, __BaseException>) {
    super({
      name: "StudioConflictError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, StudioConflictError.prototype);
    this.detail = opts.detail;
  }
}

/**
 * Returned with HTTP 502 when the graph database cannot run the query (`QueryFailed`). The message is a fixed sentence that never names the database's own error; for a query the database ran out of memory for, it advises narrowing the query, for example with fewer hops or a `LIMIT`.
 * @public
 */
export class StudioQueryFailedError extends __BaseException {
  readonly name = "StudioQueryFailedError" as const;
  readonly $fault = "server" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<StudioQueryFailedError, __BaseException>) {
    super({
      name: "StudioQueryFailedError",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, StudioQueryFailedError.prototype);
  }
}

/**
 * Returned with HTTP 504 when the query does not finish within 20 seconds (`QueryTimeout`).
 * @public
 */
export class StudioQueryTimeoutError extends __BaseException {
  readonly name = "StudioQueryTimeoutError" as const;
  readonly $fault = "server" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<StudioQueryTimeoutError, __BaseException>) {
    super({
      name: "StudioQueryTimeoutError",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, StudioQueryTimeoutError.prototype);
  }
}

/**
 * Returned with HTTP 409 by `DeployOntologyVersion` when governed metrics would break and the
 * request did not acknowledge every one of them. The engine sends it in its FastAPI error wrapper,
 * so the fields are under `detail`: `\{"detail": \{"message": "...", "breakingMetrics": [...]\}\}`.
 * Deploy again with every one of their `metricId`s in `acknowledgedBreakingMetrics`.
 * @public
 */
export class BreakingMetricsConflictError extends __BaseException {
  readonly name = "BreakingMetricsConflictError" as const;
  readonly $fault = "client" as const;
  /**
   * The refusal and the metrics that would break.
   * @public
   */
  detail: BreakingMetricsConflictDetail | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<BreakingMetricsConflictError, __BaseException>) {
    super({
      name: "BreakingMetricsConflictError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, BreakingMetricsConflictError.prototype);
    this.detail = opts.detail;
  }
}
