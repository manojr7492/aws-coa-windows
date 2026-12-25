import { ControlPlaneServiceServiceException as __BaseException } from "./ControlPlaneServiceServiceException";
export class InternalServerError extends __BaseException {
    name = "InternalServerError";
    $fault = "server";
    constructor(opts) {
        super({
            name: "InternalServerError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, InternalServerError.prototype);
    }
}
export class ServiceUnavailableError extends __BaseException {
    name = "ServiceUnavailableError";
    $fault = "server";
    $retryable = {};
    constructor(opts) {
        super({
            name: "ServiceUnavailableError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, ServiceUnavailableError.prototype);
    }
}
export class ValidationError extends __BaseException {
    name = "ValidationError";
    $fault = "client";
    code;
    path;
    rule;
    losses;
    refusals;
    constructor(opts) {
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
export class AccessDeniedError extends __BaseException {
    name = "AccessDeniedError";
    $fault = "client";
    constructor(opts) {
        super({
            name: "AccessDeniedError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, AccessDeniedError.prototype);
    }
}
export class ConflictError extends __BaseException {
    name = "ConflictError";
    $fault = "client";
    code;
    constructor(opts) {
        super({
            name: "ConflictError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, ConflictError.prototype);
        this.code = opts.code;
    }
}
export class NotFoundError extends __BaseException {
    name = "NotFoundError";
    $fault = "client";
    constructor(opts) {
        super({
            name: "NotFoundError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, NotFoundError.prototype);
    }
}
export class StudioConflictError extends __BaseException {
    name = "StudioConflictError";
    $fault = "client";
    detail;
    constructor(opts) {
        super({
            name: "StudioConflictError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, StudioConflictError.prototype);
        this.detail = opts.detail;
    }
}
export class StudioQueryFailedError extends __BaseException {
    name = "StudioQueryFailedError";
    $fault = "server";
    constructor(opts) {
        super({
            name: "StudioQueryFailedError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, StudioQueryFailedError.prototype);
    }
}
export class StudioQueryTimeoutError extends __BaseException {
    name = "StudioQueryTimeoutError";
    $fault = "server";
    constructor(opts) {
        super({
            name: "StudioQueryTimeoutError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, StudioQueryTimeoutError.prototype);
    }
}
export class BreakingMetricsConflictError extends __BaseException {
    name = "BreakingMetricsConflictError";
    $fault = "client";
    detail;
    constructor(opts) {
        super({
            name: "BreakingMetricsConflictError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, BreakingMetricsConflictError.prototype);
        this.detail = opts.detail;
    }
}
