# GetStudioGraphResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | Revision shown. | 
**mode** | [**StudioGraphMode**](StudioGraphMode.md) |  | 
**focus** | **str** | The class the focus view is centred on. | [optional] 
**total_classes** | **float** | Classes in the whole draft. | 
**truncated** | **bool** | True when the focus view hit its node limit. | 
**nodes** | [**List[StudioGraphNode]**](StudioGraphNode.md) | Class nodes shown. | 
**edges** | [**List[StudioGraphEdge]**](StudioGraphEdge.md) | Edges between the nodes shown. | 

## Example

```python
from coa_control_plane_server.models.get_studio_graph_response_content import GetStudioGraphResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetStudioGraphResponseContent from a JSON string
get_studio_graph_response_content_instance = GetStudioGraphResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetStudioGraphResponseContent.to_json())

# convert the object into a dict
get_studio_graph_response_content_dict = get_studio_graph_response_content_instance.to_dict()
# create an instance of GetStudioGraphResponseContent from a dict
get_studio_graph_response_content_from_dict = GetStudioGraphResponseContent.from_dict(get_studio_graph_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


