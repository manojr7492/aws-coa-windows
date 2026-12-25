# InterchangeReportItem

One item of an interchange report.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**object** | **str** | The object, for example &#x60;dataset:housemates&#x60; or &#x60;segment:appAffinity&#x60;. | 
**path** | **str** | The part of the object, empty for the whole object. | 
**reason** | **str** | The reason code, for example &#x60;graph_source&#x60; or &#x60;foreign_defaults&#x60;. | 
**message** | **str** | What happened, in words. | 

## Example

```python
from coa_control_plane_server.models.interchange_report_item import InterchangeReportItem

# TODO update the JSON string below
json = "{}"
# create an instance of InterchangeReportItem from a JSON string
interchange_report_item_instance = InterchangeReportItem.from_json(json)
# print the JSON string representation of the object
print(InterchangeReportItem.to_json())

# convert the object into a dict
interchange_report_item_dict = interchange_report_item_instance.to_dict()
# create an instance of InterchangeReportItem from a dict
interchange_report_item_from_dict = InterchangeReportItem.from_dict(interchange_report_item_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


