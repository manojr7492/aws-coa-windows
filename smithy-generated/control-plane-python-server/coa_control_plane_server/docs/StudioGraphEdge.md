# StudioGraphEdge

An edge between two class nodes.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | Stable edge id. | 
**kind** | [**StudioEdgeKind**](StudioEdgeKind.md) |  | 
**source** | **str** | Source class IRI (the child, or the property&#39;s domain). | 
**target** | **str** | Target class IRI (the parent, or the property&#39;s range). | 
**iri** | **str** | Object property IRI (object-property edges only). | [optional] 
**label** | **str** | Object property label (object-property edges only). | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_graph_edge import StudioGraphEdge

# TODO update the JSON string below
json = "{}"
# create an instance of StudioGraphEdge from a JSON string
studio_graph_edge_instance = StudioGraphEdge.from_json(json)
# print the JSON string representation of the object
print(StudioGraphEdge.to_json())

# convert the object into a dict
studio_graph_edge_dict = studio_graph_edge_instance.to_dict()
# create an instance of StudioGraphEdge from a dict
studio_graph_edge_from_dict = StudioGraphEdge.from_dict(studio_graph_edge_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


