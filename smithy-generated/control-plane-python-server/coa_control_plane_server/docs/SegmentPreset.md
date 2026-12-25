# SegmentPreset

A named binding of some of a segment's parameters.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**name** | **str** | The value to pass as &#x60;segments[].preset&#x60;. | 
**values** | **Dict[str, str]** | Parameter name to a preset&#39;s bound value. | 

## Example

```python
from coa_control_plane_server.models.segment_preset import SegmentPreset

# TODO update the JSON string below
json = "{}"
# create an instance of SegmentPreset from a JSON string
segment_preset_instance = SegmentPreset.from_json(json)
# print the JSON string representation of the object
print(SegmentPreset.to_json())

# convert the object into a dict
segment_preset_dict = segment_preset_instance.to_dict()
# create an instance of SegmentPreset from a dict
segment_preset_from_dict = SegmentPreset.from_dict(segment_preset_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


