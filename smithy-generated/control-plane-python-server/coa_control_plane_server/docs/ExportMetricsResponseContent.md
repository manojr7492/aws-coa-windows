# ExportMetricsResponseContent

The selected encoding, its inline file or S3 download, and omission and visibility reports.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**document_format** | [**MetricDocumentFormat**](MetricDocumentFormat.md) |  | 
**content** | **str** | Inline delivery only: the serialized file, exclusive with downloadUrl. | [optional] 
**download_url** | **str** | S3 delivery only: the presigned download URL. | [optional] 
**expires_in** | **float** | S3 delivery only: seconds until the URL expires. | [optional] 
**conversions** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Items represented differently by this format. | [optional] 
**losses** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Items omitted or refused, retaining existing reasons and paths. | [optional] 
**withheld** | **float** | Count of hidden objects; omitted when unknown, never guessed. | [optional] 

## Example

```python
from coa_control_plane_server.models.export_metrics_response_content import ExportMetricsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ExportMetricsResponseContent from a JSON string
export_metrics_response_content_instance = ExportMetricsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ExportMetricsResponseContent.to_json())

# convert the object into a dict
export_metrics_response_content_dict = export_metrics_response_content_instance.to_dict()
# create an instance of ExportMetricsResponseContent from a dict
export_metrics_response_content_from_dict = ExportMetricsResponseContent.from_dict(export_metrics_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


