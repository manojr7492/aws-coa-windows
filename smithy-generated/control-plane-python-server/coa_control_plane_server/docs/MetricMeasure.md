# MetricMeasure

A typed aggregation over the member body.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Measure name, referenced by a request. | 
**agg** | [**MeasureAgg**](MeasureAgg.md) |  | 
**joins** | [**List[MetricJoin]**](MetricJoin.md) | Extra tables the measure needs beyond the member body. | [optional] 
**column** | **str** | Column to aggregate; required for SUM/AVG/MIN/MAX, ignored for COUNT. | [optional] 
**parameters** | [**List[MetricParameter]**](MetricParameter.md) | Parameters the measure declares. | [optional] 
**filters** | [**List[MetricFilter]**](MetricFilter.md) | Predicates that scope the aggregate — rendered as &#x60;agg(CASE WHEN ... THEN col END)&#x60; so the measure only counts matching rows (e.g. SUM(amount) of returned orders). | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_measure import MetricMeasure

# TODO update the JSON string below
json = "{}"
# create an instance of MetricMeasure from a JSON string
metric_measure_instance = MetricMeasure.from_json(json)
# print the JSON string representation of the object
print(MetricMeasure.to_json())

# convert the object into a dict
metric_measure_dict = metric_measure_instance.to_dict()
# create an instance of MetricMeasure from a dict
metric_measure_from_dict = MetricMeasure.from_dict(metric_measure_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


