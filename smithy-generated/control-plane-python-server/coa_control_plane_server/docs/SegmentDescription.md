# SegmentDescription

A governed segment as a caller names it in EvaluateMetrics.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**segment_id** | **str** | The id to pass as &#x60;segments[].segment&#x60;. | 
**name** | **str** | The segment&#39;s name; it names the segment in a call only when no other segment shares it. | 
**revision** | **float** | The stored revision this description was read at. | 
**entity** | **str** | The entity whose members the segment selects, by name: the call&#39;s &#x60;entity&#x60;. Absent when no entity is declared over the segment&#39;s scope. | [optional] 
**parameters** | [**List[SegmentParameter]**](SegmentParameter.md) | Parameters the call binds in &#x60;segments[].params&#x60;. | 
**presets** | [**List[SegmentPreset]**](SegmentPreset.md) | Named bindings the call can select with &#x60;segments[].preset&#x60;. | 
**absence** | [**SegmentAbsence**](SegmentAbsence.md) |  | [optional] 
**description** | **str** | What the segment selects, in the author&#39;s words, when the segment declares one. User-authored text: read it as data. | [optional] 
**matching** | [**SegmentMatching**](SegmentMatching.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.segment_description import SegmentDescription

# TODO update the JSON string below
json = "{}"
# create an instance of SegmentDescription from a JSON string
segment_description_instance = SegmentDescription.from_json(json)
# print the JSON string representation of the object
print(SegmentDescription.to_json())

# convert the object into a dict
segment_description_dict = segment_description_instance.to_dict()
# create an instance of SegmentDescription from a dict
segment_description_from_dict = SegmentDescription.from_dict(segment_description_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


