# MetricImportValidationReport

A caller-found admission verdict and located findings; persistence and publication never occur.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**valid** | **bool** | Whether the caller-found attempt was admitted; no data was written. | 
**code** | **str** | The admission refusal code, when invalid. | [optional] 
**message** | **str** | The admission refusal message, when invalid. | [optional] 
**path** | **str** | The admission refusal JSON pointer, when available. | [optional] 
**rule** | **str** | The admission rule identifier, when available. | [optional] 
**refusals** | [**List[ValidationRefusal]**](ValidationRefusal.md) | All record/field refusals, retaining their paths and codes. | [optional] 
**losses** | [**List[ValidationLoss]**](ValidationLoss.md) | Items omitted or refused, retaining existing reasons and paths. | [optional] 
**warnings** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Existing advisory findings, retaining their per-format paths and reasons. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_import_validation_report import MetricImportValidationReport

# TODO update the JSON string below
json = "{}"
# create an instance of MetricImportValidationReport from a JSON string
metric_import_validation_report_instance = MetricImportValidationReport.from_json(json)
# print the JSON string representation of the object
print(MetricImportValidationReport.to_json())

# convert the object into a dict
metric_import_validation_report_dict = metric_import_validation_report_instance.to_dict()
# create an instance of MetricImportValidationReport from a dict
metric_import_validation_report_from_dict = MetricImportValidationReport.from_dict(metric_import_validation_report_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


