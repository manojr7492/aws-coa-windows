# SegmentParameter

One typed parameter of a segment.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | The key to bind in &#x60;segments[].params&#x60;. | 
**type** | [**SegmentParameterType**](SegmentParameterType.md) |  | 
**minimum** | **str** | Inclusive lower bound of a number parameter, as an exact decimal string. | [optional] 
**maximum** | **str** | Inclusive upper bound of a number parameter, as an exact decimal string. | [optional] 
**default** | **str** | The value used when the call binds none: an exact decimal string for a number, an allowed value for an enum, an IRI for an entity. | [optional] 
**allowed_values** | **List[str]** | The values an enum parameter accepts. | [optional] 
**entity_class** | **str** | The class whose members an entity parameter accepts, as an IRI. | [optional] 
**operator** | [**SegmentComparisonOperator**](SegmentComparisonOperator.md) |  | [optional] 
**operator_override** | **bool** | True when a number parameter declares an operator other than the template&#39;s strict &#x60;&gt;&#x60;. | [optional] 
**value_synonyms** | **Dict[str, str]** | Other words for a parameter value: alias -&gt; the allowed value (enum) or member IRI (entity). | [optional] 

## Example

```python
from coa_control_plane_server.models.segment_parameter import SegmentParameter

# TODO update the JSON string below
json = "{}"
# create an instance of SegmentParameter from a JSON string
segment_parameter_instance = SegmentParameter.from_json(json)
# print the JSON string representation of the object
print(SegmentParameter.to_json())

# convert the object into a dict
segment_parameter_dict = segment_parameter_instance.to_dict()
# create an instance of SegmentParameter from a dict
segment_parameter_from_dict = SegmentParameter.from_dict(segment_parameter_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


