# MetricAggregateMeasure

One aggregate function over one field (`dataset.field`).

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**agg** | **str** | COUNT, COUNT_DISTINCT, SUM, AVG, MIN or MAX. | 
**var_field** | **str** | The field (&#x60;dataset.field&#x60;); withheld from a caller without the schema right. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_aggregate_measure import MetricAggregateMeasure

# TODO update the JSON string below
json = "{}"
# create an instance of MetricAggregateMeasure from a JSON string
metric_aggregate_measure_instance = MetricAggregateMeasure.from_json(json)
# print the JSON string representation of the object
print(MetricAggregateMeasure.to_json())

# convert the object into a dict
metric_aggregate_measure_dict = metric_aggregate_measure_instance.to_dict()
# create an instance of MetricAggregateMeasure from a dict
metric_aggregate_measure_from_dict = MetricAggregateMeasure.from_dict(metric_aggregate_measure_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


