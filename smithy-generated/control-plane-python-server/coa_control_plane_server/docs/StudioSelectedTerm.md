# StudioSelectedTerm

A term selected in the graph that a message is about.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Term IRI. | 
**label** | **str** | Term label. | 
**kind** | [**StudioTermKind**](StudioTermKind.md) |  | 

## Example

```python
from coa_control_plane_server.models.studio_selected_term import StudioSelectedTerm

# TODO update the JSON string below
json = "{}"
# create an instance of StudioSelectedTerm from a JSON string
studio_selected_term_instance = StudioSelectedTerm.from_json(json)
# print the JSON string representation of the object
print(StudioSelectedTerm.to_json())

# convert the object into a dict
studio_selected_term_dict = studio_selected_term_instance.to_dict()
# create an instance of StudioSelectedTerm from a dict
studio_selected_term_from_dict = StudioSelectedTerm.from_dict(studio_selected_term_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


