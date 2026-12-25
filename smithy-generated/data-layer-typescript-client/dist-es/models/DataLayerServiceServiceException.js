import { ServiceException as __ServiceException, } from "@smithy/smithy-client";
export { __ServiceException };
export class DataLayerServiceServiceException extends __ServiceException {
    constructor(options) {
        super(options);
        Object.setPrototypeOf(this, DataLayerServiceServiceException.prototype);
    }
}
