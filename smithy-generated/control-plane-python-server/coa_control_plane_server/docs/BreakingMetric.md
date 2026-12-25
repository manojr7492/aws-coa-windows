# BreakingMetric

A governed metric linked to a class that a deployment would remove.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**metric_id** | **str** | Metric identifier (its name). | 
**name** | **str** | Display name of the metric. | 
**missing_class_iri** | **str** | IRI of the linked class the target version no longer contains. | 

## Example

```python
from coa_control_plane_server.models.breaking_metric import BreakingMetric

# TODO update the JSON string below
json = "{}"
# create an instance of BreakingMetric from a JSON string
breaking_metric_instance = BreakingMetric.from_json(json)
# print the JSON string representation of the object
print(BreakingMetric.to_json())

# convert the object into a dict
breaking_metric_dict = breaking_metric_instance.to_dict()
# create an instance of BreakingMetric from a dict
breaking_metric_from_dict = BreakingMetric.from_dict(breaking_metric_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


