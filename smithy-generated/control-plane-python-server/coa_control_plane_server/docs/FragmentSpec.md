# FragmentSpec

A parameterized member body plus its inputs. Present only on fragment metrics. A stored metric is either raw SQL (`expression`) or a fragment. A request may carry both: the fragment wins (see CreateMetric).

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**member_key** | **str** | The member identifier, e.g. \&quot;m.id\&quot;; the alias is the part before the dot. | 
**joins** | [**List[MetricJoin]**](MetricJoin.md) | Joins the member body needs. | [optional] 
**filters** | [**List[MetricFilter]**](MetricFilter.md) | Predicates that make up the member body. | [optional] 
**parameters** | [**List[MetricParameter]**](MetricParameter.md) | Typed parameters a metric declares. | [optional] 
**presets** | **Dict[str, Dict[str, str]]** | Preset phrase -&gt; parameter bindings, e.g. \&quot;fanatics\&quot; -&gt; {threshold: 0.8}. | [optional] 
**dimensions** | **Dict[str, str]** | Dimension name -&gt; column it groups by. | [optional] 
**dimension_joins** | [**Dict[str, MetricJoin]**](MetricJoin.md) | Dimension name -&gt; the join that reaches its column when it lives on a joined fact table rather than the member row (e.g. \&quot;studio_city\&quot; -&gt; the workouts join). | [optional] 
**subject** | **List[str]** | What this customer calls its members (\&quot;subscribers\&quot;, \&quot;viewers\&quot;) — subject nouns the matcher recognises in addition to the generic ones. | [optional] 
**numeric** | **List[str]** | Dimension names that accept numeric ranges (\&quot;age\&quot;), so \&quot;under 25\&quot; binds to them. | [optional] 
**measures** | [**List[MetricMeasure]**](MetricMeasure.md) | Measures a metric exposes. | [optional] 

## Example

```python
from coa_control_plane_server.models.fragment_spec import FragmentSpec

# TODO update the JSON string below
json = "{}"
# create an instance of FragmentSpec from a JSON string
fragment_spec_instance = FragmentSpec.from_json(json)
# print the JSON string representation of the object
print(FragmentSpec.to_json())

# convert the object into a dict
fragment_spec_dict = fragment_spec_instance.to_dict()
# create an instance of FragmentSpec from a dict
fragment_spec_from_dict = FragmentSpec.from_dict(fragment_spec_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


