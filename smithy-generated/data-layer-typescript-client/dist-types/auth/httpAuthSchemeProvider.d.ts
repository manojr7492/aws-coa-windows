import { type HandlerExecutionContext, type HttpAuthScheme, type HttpAuthSchemeParameters, type HttpAuthSchemeParametersProvider, type HttpAuthSchemeProvider, type Provider, TokenIdentity, TokenIdentityProvider } from "@smithy/types";
import type { DataLayerServiceClientResolvedConfig } from "../DataLayerServiceClient";
/**
 * @internal
 */
export interface DataLayerServiceHttpAuthSchemeParameters extends HttpAuthSchemeParameters {
}
/**
 * @internal
 */
export interface DataLayerServiceHttpAuthSchemeParametersProvider extends HttpAuthSchemeParametersProvider<DataLayerServiceClientResolvedConfig, HandlerExecutionContext, DataLayerServiceHttpAuthSchemeParameters, object> {
}
/**
 * @internal
 */
export declare const defaultDataLayerServiceHttpAuthSchemeParametersProvider: (config: DataLayerServiceClientResolvedConfig, context: HandlerExecutionContext, input: object) => Promise<DataLayerServiceHttpAuthSchemeParameters>;
/**
 * @internal
 */
export interface DataLayerServiceHttpAuthSchemeProvider extends HttpAuthSchemeProvider<DataLayerServiceHttpAuthSchemeParameters> {
}
/**
 * @internal
 */
export declare const defaultDataLayerServiceHttpAuthSchemeProvider: DataLayerServiceHttpAuthSchemeProvider;
/**
 * @public
 */
export interface HttpAuthSchemeInputConfig {
    /**
     * A comma-separated list of case-sensitive auth scheme names.
     * An auth scheme name is a fully qualified auth scheme ID with the namespace prefix trimmed.
     * For example, the auth scheme with ID aws.auth#sigv4 is named sigv4.
     * @public
     */
    authSchemePreference?: string[] | Provider<string[]>;
    /**
     * Configuration of HttpAuthSchemes for a client which provides default identity providers and signers per auth scheme.
     * @internal
     */
    httpAuthSchemes?: HttpAuthScheme[];
    /**
     * Configuration of an HttpAuthSchemeProvider for a client which resolves which HttpAuthScheme to use.
     * @internal
     */
    httpAuthSchemeProvider?: DataLayerServiceHttpAuthSchemeProvider;
    /**
     * The token used to authenticate requests.
     */
    token?: TokenIdentity | TokenIdentityProvider;
}
/**
 * @internal
 */
export interface HttpAuthSchemeResolvedConfig {
    /**
     * A comma-separated list of case-sensitive auth scheme names.
     * An auth scheme name is a fully qualified auth scheme ID with the namespace prefix trimmed.
     * For example, the auth scheme with ID aws.auth#sigv4 is named sigv4.
     * @public
     */
    readonly authSchemePreference: Provider<string[]>;
    /**
     * Configuration of HttpAuthSchemes for a client which provides default identity providers and signers per auth scheme.
     * @internal
     */
    readonly httpAuthSchemes: HttpAuthScheme[];
    /**
     * Configuration of an HttpAuthSchemeProvider for a client which resolves which HttpAuthScheme to use.
     * @internal
     */
    readonly httpAuthSchemeProvider: DataLayerServiceHttpAuthSchemeProvider;
    /**
     * The token used to authenticate requests.
     */
    readonly token?: TokenIdentityProvider;
}
/**
 * @internal
 */
export declare const resolveHttpAuthSchemeConfig: <T>(config: T & HttpAuthSchemeInputConfig) => T & HttpAuthSchemeResolvedConfig;
