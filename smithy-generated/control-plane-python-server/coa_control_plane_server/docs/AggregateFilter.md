# AggregateFilter

A segment and the values its parameters are bound to.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**segment** | **str** | The segment&#39;s id. | 
**values** | **Dict[str, str]** |  | [optional] 

## Example

```python
from coa_control_plane_server.models.aggregate_filter import AggregateFilter

# TODO update the JSON string below
json = "{}"
# create an instance of AggregateFilter from a JSON string
aggregate_filter_instance = AggregateFilter.from_json(json)
# print the JSON string representation of the object
print(AggregateFilter.to_json())

# convert the object into a dict
aggregate_filter_dict = aggregate_filter_instance.to_dict()
# create an instance of AggregateFilter from a dict
aggregate_filter_from_dict = AggregateFilter.from_dict(aggregate_filter_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


