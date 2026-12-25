# ImportMetricsRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**document_format** | [**MetricDocumentFormat**](MetricDocumentFormat.md) |  | 
**content** | **str** | The inline file; exclusive with s3Key and inline governed documents. | [optional] 
**s3_key** | **str** | The uploaded file under this namespace’s imports prefix, from GetOsiUploadUrl. | [optional] 
**documents** | **List[object]** | Inline governed envelopes; exclusive with content and s3Key. | [optional] 
**loss** | **List[object]** | The native/governed file loss report; a governed import refuses a nonempty list. | [optional] 
**data_source_id** | **str** | The approved governed source or optional Ossie override; unsupported for other imports. | [optional] 
**replace** | **bool** | Governed documents only: replace existing visible keys atomically; defaults false. | [optional] 
**accept_losses** | **bool** | Ossie only: accept its reported per-item losses; defaults false. | [optional] 
**dry_run** | **bool** | Validate without persistence or publication; OSI refuses true with unsupported_feature. | [optional] 
**client_token** | **str** | OSI only: preserve the existing idempotency token behavior. | [optional] 

## Example

```python
from coa_control_plane_server.models.import_metrics_request_content import ImportMetricsRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of ImportMetricsRequestContent from a JSON string
import_metrics_request_content_instance = ImportMetricsRequestContent.from_json(json)
# print the JSON string representation of the object
print(ImportMetricsRequestContent.to_json())

# convert the object into a dict
import_metrics_request_content_dict = import_metrics_request_content_instance.to_dict()
# create an instance of ImportMetricsRequestContent from a dict
import_metrics_request_content_from_dict = ImportMetricsRequestContent.from_dict(import_metrics_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


