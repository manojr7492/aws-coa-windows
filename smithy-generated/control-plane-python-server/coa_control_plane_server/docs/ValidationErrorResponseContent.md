# ValidationErrorResponseContent

Standard error structure. The metric operations, and any operation whose error body carries `code`, answer with `X-Amzn-ErrorType` naming the shape, which a restJson1 client reads before a body `code` member: the client raises the modelled type, and `code` stays the reason.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | Human-readable description of the validation failure. | 
**code** | **str** | For a refused definition (a metric or segment save, or a request the schema refuses): the typed refusal code, for example &#x60;schema_validation&#x60;, &#x60;not_in_enum&#x60; or &#x60;unsupported_syntax&#x60;. | [optional] 
**path** | **str** | The RFC 6901 JSON pointer of the offending element in the request body; empty for the whole body. | [optional] 
**rule** | **str** | The identifier of the grammar or admission rule that failed, for example &#x60;fragment.filter.param-declared&#x60;. | [optional] 
**losses** | [**List[ValidationLoss]**](ValidationLoss.md) | For an Ossie import of another tool&#39;s file that would lose items: every item that would not be stored, so a client can show them before it imports again with acceptLosses. | [optional] 
**refusals** | [**List[ValidationRefusal]**](ValidationRefusal.md) | For a refused metric-record import: every error, each naming its record and field. | [optional] 

## Example

```python
from coa_control_plane_server.models.validation_error_response_content import ValidationErrorResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ValidationErrorResponseContent from a JSON string
validation_error_response_content_instance = ValidationErrorResponseContent.from_json(json)
# print the JSON string representation of the object
print(ValidationErrorResponseContent.to_json())

# convert the object into a dict
validation_error_response_content_dict = validation_error_response_content_instance.to_dict()
# create an instance of ValidationErrorResponseContent from a dict
validation_error_response_content_from_dict = ValidationErrorResponseContent.from_dict(validation_error_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


