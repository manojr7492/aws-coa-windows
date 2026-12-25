# StopSourceIngestionRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**expected_run_id** | **str** | The run the caller observed, from &#x60;documentDetails.currentRunId&#x60;. | 
**expected_generation** | **float** | The generation the caller observed, from &#x60;documentDetails.ingestionGeneration&#x60;. At most 2^53 - 1, the largest integer a JavaScript client can send exactly. | 
**client_request_token** | **str** | Idempotency token for this stop request. Reuse it only to retry the same request. | 

## Example

```python
from coa_control_plane_server.models.stop_source_ingestion_request_content import StopSourceIngestionRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of StopSourceIngestionRequestContent from a JSON string
stop_source_ingestion_request_content_instance = StopSourceIngestionRequestContent.from_json(json)
# print the JSON string representation of the object
print(StopSourceIngestionRequestContent.to_json())

# convert the object into a dict
stop_source_ingestion_request_content_dict = stop_source_ingestion_request_content_instance.to_dict()
# create an instance of StopSourceIngestionRequestContent from a dict
stop_source_ingestion_request_content_from_dict = StopSourceIngestionRequestContent.from_dict(stop_source_ingestion_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


