"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BreakingMetricsConflictError = exports.StudioQueryTimeoutError = exports.StudioQueryFailedError = exports.StudioConflictError = exports.NotFoundError = exports.ConflictError = exports.AccessDeniedError = exports.ValidationError = exports.ServiceUnavailableError = exports.InternalServerError = void 0;
const ControlPlaneServiceServiceException_1 = require("./ControlPlaneServiceServiceException");
class InternalServerError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.InternalServerError = InternalServerError;
class ServiceUnavailableError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.ServiceUnavailableError = ServiceUnavailableError;
class ValidationError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.ValidationError = ValidationError;
class AccessDeniedError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.AccessDeniedError = AccessDeniedError;
class ConflictError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.ConflictError = ConflictError;
class NotFoundError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.NotFoundError = NotFoundError;
class StudioConflictError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.StudioConflictError = StudioConflictError;
class StudioQueryFailedError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.StudioQueryFailedError = StudioQueryFailedError;
class StudioQueryTimeoutError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.StudioQueryTimeoutError = StudioQueryTimeoutError;
class BreakingMetricsConflictError extends ControlPlaneServiceServiceException_1.ControlPlaneServiceServiceException {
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
exports.BreakingMetricsConflictError = BreakingMetricsConflictError;
