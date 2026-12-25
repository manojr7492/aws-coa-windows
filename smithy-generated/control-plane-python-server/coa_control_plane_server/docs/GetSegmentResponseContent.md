# GetSegmentResponseContent

Result of describing a single segment.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**segment** | [**SegmentDescription**](SegmentDescription.md) |  | 

## Example

```python
from coa_control_plane_server.models.get_segment_response_content import GetSegmentResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetSegmentResponseContent from a JSON string
get_segment_response_content_instance = GetSegmentResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetSegmentResponseContent.to_json())

# convert the object into a dict
get_segment_response_content_dict = get_segment_response_content_instance.to_dict()
# create an instance of GetSegmentResponseContent from a dict
get_segment_response_content_from_dict = GetSegmentResponseContent.from_dict(get_segment_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


