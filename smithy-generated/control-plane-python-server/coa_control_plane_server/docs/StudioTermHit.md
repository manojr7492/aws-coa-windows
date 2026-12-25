# StudioTermHit

A search hit.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**iri** | **str** | Term IRI. | 
**label** | **str** | Term label. | 
**kind** | [**StudioTermKind**](StudioTermKind.md) |  | 

## Example

```python
from coa_control_plane_server.models.studio_term_hit import StudioTermHit

# TODO update the JSON string below
json = "{}"
# create an instance of StudioTermHit from a JSON string
studio_term_hit_instance = StudioTermHit.from_json(json)
# print the JSON string representation of the object
print(StudioTermHit.to_json())

# convert the object into a dict
studio_term_hit_dict = studio_term_hit_instance.to_dict()
# create an instance of StudioTermHit from a dict
studio_term_hit_from_dict = StudioTermHit.from_dict(studio_term_hit_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


