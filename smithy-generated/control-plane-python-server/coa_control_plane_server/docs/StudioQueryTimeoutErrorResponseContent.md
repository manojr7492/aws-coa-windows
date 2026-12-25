# StudioQueryTimeoutErrorResponseContent

Returned with HTTP 504 when the query does not finish within 20 seconds (`QueryTimeout`).

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | Advice to narrow the query. | 

## Example

```python
from coa_control_plane_server.models.studio_query_timeout_error_response_content import StudioQueryTimeoutErrorResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of StudioQueryTimeoutErrorResponseContent from a JSON string
studio_query_timeout_error_response_content_instance = StudioQueryTimeoutErrorResponseContent.from_json(json)
# print the JSON string representation of the object
print(StudioQueryTimeoutErrorResponseContent.to_json())

# convert the object into a dict
studio_query_timeout_error_response_content_dict = studio_query_timeout_error_response_content_instance.to_dict()
# create an instance of StudioQueryTimeoutErrorResponseContent from a dict
studio_query_timeout_error_response_content_from_dict = StudioQueryTimeoutErrorResponseContent.from_dict(studio_query_timeout_error_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


