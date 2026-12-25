# MetricRecords


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**metric_records** | [**MetricRecordsImportReport**](MetricRecordsImportReport.md) |  | 

## Example

```python
from coa_control_plane_server.models.metric_records import MetricRecords

# TODO update the JSON string below
json = "{}"
# create an instance of MetricRecords from a JSON string
metric_records_instance = MetricRecords.from_json(json)
# print the JSON string representation of the object
print(MetricRecords.to_json())

# convert the object into a dict
metric_records_dict = metric_records_instance.to_dict()
# create an instance of MetricRecords from a dict
metric_records_from_dict = MetricRecords.from_dict(metric_records_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


