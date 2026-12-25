# QueryTimeoutErrorResponseContent

Returned with HTTP 504 when a query does not finish in time. For `RunSparqlQuery` that is a query that runs past its 20 second budget: narrow it. When the data layer itself stops waiting after its 29 second REST budget, `error` is `rest_deadline_exceeded` and `limitMs` is that budget; the request may still be completing on the server.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**message** | **str** | Human-readable description of the error. | 
**error** | **str** | &#x60;rest_deadline_exceeded&#x60; when the data layer stopped waiting after its REST budget. | [optional] 
**limit_ms** | **float** | The REST budget in milliseconds, when &#x60;error&#x60; is set. | [optional] 

## Example

```python
from coa_data_layer_server.models.query_timeout_error_response_content import QueryTimeoutErrorResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of QueryTimeoutErrorResponseContent from a JSON string
query_timeout_error_response_content_instance = QueryTimeoutErrorResponseContent.from_json(json)
# print the JSON string representation of the object
print(QueryTimeoutErrorResponseContent.to_json())

# convert the object into a dict
query_timeout_error_response_content_dict = query_timeout_error_response_content_instance.to_dict()
# create an instance of QueryTimeoutErrorResponseContent from a dict
query_timeout_error_response_content_from_dict = QueryTimeoutErrorResponseContent.from_dict(query_timeout_error_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


