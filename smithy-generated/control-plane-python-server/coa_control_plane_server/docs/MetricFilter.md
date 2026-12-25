# MetricFilter

A typed predicate: column OP a bound parameter or a literal. Exactly one of `param` / `value` is set. No raw SQL — this is what keeps a metric dialect-agnostic and injection-safe.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**column** | **str** | Column being compared. | 
**op** | [**FilterOp**](FilterOp.md) |  | 
**param** | **str** | Name of the parameter supplying the right-hand value. | [optional] 
**value** | **str** | A fixed right-hand literal (used instead of &#x60;param&#x60;), as a string the service coerces to the column&#39;s type. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_filter import MetricFilter

# TODO update the JSON string below
json = "{}"
# create an instance of MetricFilter from a JSON string
metric_filter_instance = MetricFilter.from_json(json)
# print the JSON string representation of the object
print(MetricFilter.to_json())

# convert the object into a dict
metric_filter_dict = metric_filter_instance.to_dict()
# create an instance of MetricFilter from a dict
metric_filter_from_dict = MetricFilter.from_dict(metric_filter_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


