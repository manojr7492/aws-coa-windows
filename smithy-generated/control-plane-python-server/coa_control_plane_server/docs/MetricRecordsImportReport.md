# MetricRecordsImportReport

The names created atomically by CreateMetric admission, with per-record advisory findings.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**created** | **List[str]** | Metric names created by the guarded batch, in file order. | 
**warnings** | [**List[InterchangeReportItem]**](InterchangeReportItem.md) | Existing advisory findings, retaining their per-format paths and reasons. | 

## Example

```python
from coa_control_plane_server.models.metric_records_import_report import MetricRecordsImportReport

# TODO update the JSON string below
json = "{}"
# create an instance of MetricRecordsImportReport from a JSON string
metric_records_import_report_instance = MetricRecordsImportReport.from_json(json)
# print the JSON string representation of the object
print(MetricRecordsImportReport.to_json())

# convert the object into a dict
metric_records_import_report_dict = metric_records_import_report_instance.to_dict()
# create an instance of MetricRecordsImportReport from a dict
metric_records_import_report_from_dict = MetricRecordsImportReport.from_dict(metric_records_import_report_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


