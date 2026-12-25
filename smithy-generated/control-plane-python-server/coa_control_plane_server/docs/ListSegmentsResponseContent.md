# ListSegmentsResponseContent

Paginated list of segment descriptions.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**next_token** | **str** | Opaque token for fetching the next page; absent when there are no more results. | [optional] 
**segments** | [**List[SegmentDescription]**](SegmentDescription.md) | Segments in the namespace, ordered by id. | 

## Example

```python
from coa_control_plane_server.models.list_segments_response_content import ListSegmentsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of ListSegmentsResponseContent from a JSON string
list_segments_response_content_instance = ListSegmentsResponseContent.from_json(json)
# print the JSON string representation of the object
print(ListSegmentsResponseContent.to_json())

# convert the object into a dict
list_segments_response_content_dict = list_segments_response_content_instance.to_dict()
# create an instance of ListSegmentsResponseContent from a dict
list_segments_response_content_from_dict = ListSegmentsResponseContent.from_dict(list_segments_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


