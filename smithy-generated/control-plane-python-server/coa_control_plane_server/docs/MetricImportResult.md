# MetricImportResult

Exactly one result: the selected codec's import report, or rollback-only validation.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**governed_documents** | [**GovernedDocumentsImportReport**](GovernedDocumentsImportReport.md) |  | 
**coa_native** | [**CoaNativeImportReport**](CoaNativeImportReport.md) |  | 
**ossie** | [**OssieImportReport**](OssieImportReport.md) |  | 
**metric_records** | [**MetricRecordsImportReport**](MetricRecordsImportReport.md) |  | 
**osi** | [**ImportOsiOutput**](ImportOsiOutput.md) |  | 
**validation** | [**MetricImportValidationReport**](MetricImportValidationReport.md) |  | 

## Example

```python
from coa_control_plane_server.models.metric_import_result import MetricImportResult

# TODO update the JSON string below
json = "{}"
# create an instance of MetricImportResult from a JSON string
metric_import_result_instance = MetricImportResult.from_json(json)
# print the JSON string representation of the object
print(MetricImportResult.to_json())

# convert the object into a dict
metric_import_result_dict = metric_import_result_instance.to_dict()
# create an instance of MetricImportResult from a dict
metric_import_result_from_dict = MetricImportResult.from_dict(metric_import_result_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


