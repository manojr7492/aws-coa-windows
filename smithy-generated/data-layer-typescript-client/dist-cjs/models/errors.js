"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryTimeoutError = exports.VKGExecutionError = exports.QueryTranslationError = exports.QueryRejectedError = exports.NoResultError = exports.DataSourceUnavailableError = exports.RateLimitExceededError = exports.OntologyNotPublishedError = exports.NamespaceNotFoundError = exports.AccessDeniedError = exports.ValidationError = exports.ServiceUnavailableError = exports.InternalServerError = void 0;
const DataLayerServiceServiceException_1 = require("./DataLayerServiceServiceException");
class InternalServerError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
class ServiceUnavailableError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
class ValidationError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
class AccessDeniedError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
class NamespaceNotFoundError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.NamespaceNotFoundError = NamespaceNotFoundError;
class OntologyNotPublishedError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.OntologyNotPublishedError = OntologyNotPublishedError;
class RateLimitExceededError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.RateLimitExceededError = RateLimitExceededError;
class DataSourceUnavailableError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.DataSourceUnavailableError = DataSourceUnavailableError;
class NoResultError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.NoResultError = NoResultError;
class QueryRejectedError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.QueryRejectedError = QueryRejectedError;
class QueryTranslationError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.QueryTranslationError = QueryTranslationError;
class VKGExecutionError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.VKGExecutionError = VKGExecutionError;
class QueryTimeoutError extends DataLayerServiceServiceException_1.DataLayerServiceServiceException {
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
exports.QueryTimeoutError = QueryTimeoutError;
