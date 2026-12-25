# MetricFragmentBody

A fragment metric's body. `spec` and `sourceTable` are withheld without `viewSource`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**spec** | [**FragmentSpec**](FragmentSpec.md) |  | [optional] 
**data_source_id** | **str** | Data source identifier reference. | 
**source_table** | **str** | Source table name reference. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_fragment_body import MetricFragmentBody

# TODO update the JSON string below
json = "{}"
# create an instance of MetricFragmentBody from a JSON string
metric_fragment_body_instance = MetricFragmentBody.from_json(json)
# print the JSON string representation of the object
print(MetricFragmentBody.to_json())

# convert the object into a dict
metric_fragment_body_dict = metric_fragment_body_instance.to_dict()
# create an instance of MetricFragmentBody from a dict
metric_fragment_body_from_dict = MetricFragmentBody.from_dict(metric_fragment_body_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


