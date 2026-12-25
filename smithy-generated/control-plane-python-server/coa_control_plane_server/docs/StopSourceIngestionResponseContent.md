# StopSourceIngestionResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**source_id** | **str** | Identifier of the source. | 
**status** | [**SourceStatus**](SourceStatus.md) |  | 
**run_id** | **str** | The run accepted for stopping. | 
**generation** | **float** | The generation accepted for stopping. | 

## Example

```python
from coa_control_plane_server.models.stop_source_ingestion_response_content import StopSourceIngestionResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of StopSourceIngestionResponseContent from a JSON string
stop_source_ingestion_response_content_instance = StopSourceIngestionResponseContent.from_json(json)
# print the JSON string representation of the object
print(StopSourceIngestionResponseContent.to_json())

# convert the object into a dict
stop_source_ingestion_response_content_dict = stop_source_ingestion_response_content_instance.to_dict()
# create an instance of StopSourceIngestionResponseContent from a dict
stop_source_ingestion_response_content_from_dict = StopSourceIngestionResponseContent.from_dict(stop_source_ingestion_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


