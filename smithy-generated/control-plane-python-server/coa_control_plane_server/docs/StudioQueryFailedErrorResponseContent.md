# StudioQueryFailedErrorResponseContent

Returned with HTTP 502 when the graph database cannot run the query (`QueryFailed`). The message is a fixed sentence that never names the database's own error; for a query the database ran out of memory for, it advises narrowing the query, for example with fewer hops or a `LIMIT`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | What failed, in one line. | 

## Example

```python
from coa_control_plane_server.models.studio_query_failed_error_response_content import StudioQueryFailedErrorResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of StudioQueryFailedErrorResponseContent from a JSON string
studio_query_failed_error_response_content_instance = StudioQueryFailedErrorResponseContent.from_json(json)
# print the JSON string representation of the object
print(StudioQueryFailedErrorResponseContent.to_json())

# convert the object into a dict
studio_query_failed_error_response_content_dict = studio_query_failed_error_response_content_instance.to_dict()
# create an instance of StudioQueryFailedErrorResponseContent from a dict
studio_query_failed_error_response_content_from_dict = StudioQueryFailedErrorResponseContent.from_dict(studio_query_failed_error_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


