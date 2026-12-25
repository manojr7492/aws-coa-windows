# StudioPreviewGraph

The graph after a change set, with what it adds, changes and removes marked.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | Revision the change set was run on. | 
**mode** | [**StudioGraphMode**](StudioGraphMode.md) |  | 
**focus** | **str** | The class the focus view is centred on. | [optional] 
**total_classes** | **float** | Classes in the whole draft after the change set. | 
**truncated** | **bool** | True when the focus view hit its node limit. | 
**nodes** | [**List[StudioPreviewNode]**](StudioPreviewNode.md) | Class nodes, the ones the change set removes included. | 
**edges** | [**List[StudioPreviewEdge]**](StudioPreviewEdge.md) | Edges between them, the ones the change set removes included. | 

## Example

```python
from coa_control_plane_server.models.studio_preview_graph import StudioPreviewGraph

# TODO update the JSON string below
json = "{}"
# create an instance of StudioPreviewGraph from a JSON string
studio_preview_graph_instance = StudioPreviewGraph.from_json(json)
# print the JSON string representation of the object
print(StudioPreviewGraph.to_json())

# convert the object into a dict
studio_preview_graph_dict = studio_preview_graph_instance.to_dict()
# create an instance of StudioPreviewGraph from a dict
studio_preview_graph_from_dict = StudioPreviewGraph.from_dict(studio_preview_graph_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


