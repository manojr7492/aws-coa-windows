import { DataLayerServiceServiceException as __BaseException } from "./DataLayerServiceServiceException";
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
export class NamespaceNotFoundError extends __BaseException {
    name = "NamespaceNotFoundError";
    $fault = "client";
    namespaceId;
    rejectionCode;
    constructor(opts) {
        super({
            name: "NamespaceNotFoundError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, NamespaceNotFoundError.prototype);
        this.namespaceId = opts.namespaceId;
        this.rejectionCode = opts.rejectionCode;
    }
}
export class OntologyNotPublishedError extends __BaseException {
    name = "OntologyNotPublishedError";
    $fault = "client";
    namespaceId;
    constructor(opts) {
        super({
            name: "OntologyNotPublishedError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, OntologyNotPublishedError.prototype);
        this.namespaceId = opts.namespaceId;
    }
}
export class RateLimitExceededError extends __BaseException {
    name = "RateLimitExceededError";
    $fault = "client";
    retryAfterSeconds;
    constructor(opts) {
        super({
            name: "RateLimitExceededError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, RateLimitExceededError.prototype);
        this.retryAfterSeconds = opts.retryAfterSeconds;
    }
}
export class DataSourceUnavailableError extends __BaseException {
    name = "DataSourceUnavailableError";
    $fault = "server";
    dataSourceId;
    constructor(opts) {
        super({
            name: "DataSourceUnavailableError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, DataSourceUnavailableError.prototype);
        this.dataSourceId = opts.dataSourceId;
    }
}
export class NoResultError extends __BaseException {
    name = "NoResultError";
    $fault = "client";
    tier;
    constructor(opts) {
        super({
            name: "NoResultError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, NoResultError.prototype);
        this.tier = opts.tier;
    }
}
export class QueryRejectedError extends __BaseException {
    name = "QueryRejectedError";
    $fault = "client";
    rejectionCode;
    constructor(opts) {
        super({
            name: "QueryRejectedError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, QueryRejectedError.prototype);
        this.rejectionCode = opts.rejectionCode;
    }
}
export class QueryTranslationError extends __BaseException {
    name = "QueryTranslationError";
    $fault = "client";
    constructor(opts) {
        super({
            name: "QueryTranslationError",
            $fault: "client",
            ...opts,
        });
        Object.setPrototypeOf(this, QueryTranslationError.prototype);
    }
}
export class VKGExecutionError extends __BaseException {
    name = "VKGExecutionError";
    $fault = "server";
    constructor(opts) {
        super({
            name: "VKGExecutionError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, VKGExecutionError.prototype);
    }
}
export class QueryTimeoutError extends __BaseException {
    name = "QueryTimeoutError";
    $fault = "server";
    error;
    limitMs;
    constructor(opts) {
        super({
            name: "QueryTimeoutError",
            $fault: "server",
            ...opts,
        });
        Object.setPrototypeOf(this, QueryTimeoutError.prototype);
        this.error = opts.error;
        this.limitMs = opts.limitMs;
    }
}
