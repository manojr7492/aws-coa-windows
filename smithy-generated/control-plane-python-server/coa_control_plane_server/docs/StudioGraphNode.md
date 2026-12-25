# StudioGraphNode

A class node of the draft graph.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Class IRI. | 
**label** | **str** | Class label. | 
**grounded** | **bool** | True when the class is grounded to a reference ontology (&#x60;skos:exactMatch&#x60; / &#x60;closeMatch&#x60; outside the namespace). | 
**editable** | **bool** | True when the class is in the namespace&#39;s IRI space, so ops may change it. | 
**attributes** | [**List[StudioAttribute]**](StudioAttribute.md) | Its datatype properties, at most 100. | 
**attribute_count** | **float** | How many datatype properties it has. | 

## Example

```python
from coa_control_plane_server.models.studio_graph_node import StudioGraphNode

# TODO update the JSON string below
json = "{}"
# create an instance of StudioGraphNode from a JSON string
studio_graph_node_instance = StudioGraphNode.from_json(json)
# print the JSON string representation of the object
print(StudioGraphNode.to_json())

# convert the object into a dict
studio_graph_node_dict = studio_graph_node_instance.to_dict()
# create an instance of StudioGraphNode from a dict
studio_graph_node_from_dict = StudioGraphNode.from_dict(studio_graph_node_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


