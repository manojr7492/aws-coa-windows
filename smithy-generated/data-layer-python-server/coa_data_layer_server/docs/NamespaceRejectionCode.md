# NamespaceRejectionCode

The reason a request was rejected for a namespace that does not exist. One value; a distinct enum from `RejectionCode` so a client handling `NamespaceNotFoundError` (404) sees exactly this code, kept separate from the 400 `QueryRejectedError` reasons.

## Enum

* `UNKNOWN_NAMESPACE` (value: `'UNKNOWN_NAMESPACE'`)

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


