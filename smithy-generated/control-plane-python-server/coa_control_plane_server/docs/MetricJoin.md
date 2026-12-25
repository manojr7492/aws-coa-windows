# MetricJoin

A join to another table, aliased, on one or more column equalities.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**table** | **str** | Table to join to. | 
**alias** | **str** | Alias the joined table is referenced by. | 
**on** | [**List[JoinOn]**](JoinOn.md) | Column equalities forming the ON condition. | 
**relationship** | [**JoinRelationship**](JoinRelationship.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_join import MetricJoin

# TODO update the JSON string below
json = "{}"
# create an instance of MetricJoin from a JSON string
metric_join_instance = MetricJoin.from_json(json)
# print the JSON string representation of the object
print(MetricJoin.to_json())

# convert the object into a dict
metric_join_dict = metric_join_instance.to_dict()
# create an instance of MetricJoin from a dict
metric_join_from_dict = MetricJoin.from_dict(metric_join_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


