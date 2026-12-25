# ImportMetricsResponseContent

The selected document encoding and its validation, committed import or unchanged OSI report.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**document_format** | [**MetricDocumentFormat**](MetricDocumentFormat.md) |  | 
**result** | [**MetricImportResult**](MetricImportResult.md) |  | 

## Example

```python
from coa_control_plane_server.models.import_metrics_response_content import ImportMetricsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ImportMetricsResponseContent from a JSON string
import_metrics_response_content_instance = ImportMetricsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ImportMetricsResponseContent.to_json())

# convert the object into a dict
import_metrics_response_content_dict = import_metrics_response_content_instance.to_dict()
# create an instance of ImportMetricsResponseContent from a dict
import_metrics_response_content_from_dict = ImportMetricsResponseContent.from_dict(import_metrics_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


