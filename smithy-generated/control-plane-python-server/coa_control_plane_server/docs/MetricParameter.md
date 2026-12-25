# MetricParameter

A typed, bounded parameter a caller fills at request time.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | Parameter name, referenced by filters and supplied by callers. | 
**type** | [**ParamType**](ParamType.md) |  | 
**default_value** | **str** | Value used when the caller supplies none, as a string the service coerces to &#x60;type&#x60; (e.g. \&quot;0.5\&quot; for a NUMBER parameter). | [optional] 
**minimum** | **float** | Lower bound for a NUMBER parameter. | [optional] 
**maximum** | **float** | Upper bound for a NUMBER parameter. | [optional] 
**allowed_values** | **List[str]** | Permitted values for an ENUM parameter. | [optional] 
**entity_class** | **str** | For an ENTITY parameter: the A-Box class whose values fill it (\&quot;genre\&quot;, \&quot;artist\&quot;). Lets the matcher bind a bare value to this metric by its class. | [optional] 
**omit_when_negated** | **bool** | For a cutoff parameter (an intensity threshold such as an affinity score): when the metric is denied without a qualifier (\&quot;doesn&#39;t use Netflix\&quot;), deny it at every level, so the excluded condition omits this parameter&#39;s filter. Leave unset when the default is part of what the metric means (\&quot;big spenders\&quot; &#x3D; total above 100): then \&quot;not big spenders\&quot; keeps the cutoff. | [optional] 

## Example

```python
from coa_control_plane_server.models.metric_parameter import MetricParameter

# TODO update the JSON string below
json = "{}"
# create an instance of MetricParameter from a JSON string
metric_parameter_instance = MetricParameter.from_json(json)
# print the JSON string representation of the object
print(MetricParameter.to_json())

# convert the object into a dict
metric_parameter_dict = metric_parameter_instance.to_dict()
# create an instance of MetricParameter from a dict
metric_parameter_from_dict = MetricParameter.from_dict(metric_parameter_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


