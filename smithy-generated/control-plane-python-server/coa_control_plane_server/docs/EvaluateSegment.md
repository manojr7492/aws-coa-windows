# EvaluateSegment

One segment of a call and the values bound to its parameters.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**segment** | **str** | Segment id, or its name when no other segment shares it. | 
**preset** | **str** | A preset of the segment that binds some parameters. | [optional] 
**params** | **Dict[str, object]** | Parameter name to a single string or number value. | [optional] 
**polarity** | **str** | &#x60;include&#x60; (the default) or &#x60;exclude&#x60;: an excluded segment removes its members. Exclusion is served only when &#x60;segmentLogic&#x60; is &#x60;AND&#x60; and at least one segment is included; otherwise the call is refused &#x60;unsupported_feature&#x60; with 0 answer executions. | [optional] 
**expected_revision** | **float** | The segment revision the caller read (e.g. from GetSegment); a different current revision refuses &#x60;revision_mismatch&#x60; with 0 answer executions. | [optional] 

## Example

```python
from coa_control_plane_server.models.evaluate_segment import EvaluateSegment

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateSegment from a JSON string
evaluate_segment_instance = EvaluateSegment.from_json(json)
# print the JSON string representation of the object
print(EvaluateSegment.to_json())

# convert the object into a dict
evaluate_segment_dict = evaluate_segment_instance.to_dict()
# create an instance of EvaluateSegment from a dict
evaluate_segment_from_dict = EvaluateSegment.from_dict(evaluate_segment_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


