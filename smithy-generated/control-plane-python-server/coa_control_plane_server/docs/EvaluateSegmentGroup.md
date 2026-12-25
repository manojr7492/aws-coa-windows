# EvaluateSegmentGroup

One bracketed group: at least two segments, combined by a logic other than the call's own. An excluded segment needs an `AND` group with a positive segment, as in the call.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**logic** | [**EvaluateSegmentLogic**](EvaluateSegmentLogic.md) |  | 
**segments** | [**List[EvaluateSegment]**](EvaluateSegment.md) | The group&#39;s segments; a segment here takes the same members as one of the call&#39;s. | 

## Example

```python
from coa_control_plane_server.models.evaluate_segment_group import EvaluateSegmentGroup

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateSegmentGroup from a JSON string
evaluate_segment_group_instance = EvaluateSegmentGroup.from_json(json)
# print the JSON string representation of the object
print(EvaluateSegmentGroup.to_json())

# convert the object into a dict
evaluate_segment_group_dict = evaluate_segment_group_instance.to_dict()
# create an instance of EvaluateSegmentGroup from a dict
evaluate_segment_group_from_dict = EvaluateSegmentGroup.from_dict(evaluate_segment_group_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


