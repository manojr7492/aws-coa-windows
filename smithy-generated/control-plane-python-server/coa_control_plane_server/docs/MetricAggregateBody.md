# MetricAggregateBody

An aggregate metric's body: `measure` over its base `dataset`, with segment filters.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**dataset** | **str** | The base dataset; withheld from a caller without &#x60;viewSource&#x60;, as &#x60;field&#x60; and &#x60;allowedDimensions&#x60; are. | [optional] 
**measure** | [**MetricAggregateMeasure**](MetricAggregateMeasure.md) |  | 
**filters** | [**List[AggregateFilter]**](AggregateFilter.md) | Definition-time segment filters, each a segment and its bound values. | [optional] 
**allowed_dimensions** | **List[str]** | Fields (&#x60;dataset.field&#x60;) a call may group by. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_aggregate_body import MetricAggregateBody

# TODO update the JSON string below
json = "{}"
# create an instance of MetricAggregateBody from a JSON string
metric_aggregate_body_instance = MetricAggregateBody.from_json(json)
# print the JSON string representation of the object
print(MetricAggregateBody.to_json())

# convert the object into a dict
metric_aggregate_body_dict = metric_aggregate_body_instance.to_dict()
# create an instance of MetricAggregateBody from a dict
metric_aggregate_body_from_dict = MetricAggregateBody.from_dict(metric_aggregate_body_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


