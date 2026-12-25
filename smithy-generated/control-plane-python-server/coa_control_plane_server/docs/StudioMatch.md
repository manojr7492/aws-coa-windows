# StudioMatch

A grounding of a class.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**target** | **str** | Reference-ontology IRI. | 
**kind** | [**StudioMatchKind**](StudioMatchKind.md) |  | 

## Example

```python
from coa_control_plane_server.models.studio_match import StudioMatch

# TODO update the JSON string below
json = "{}"
# create an instance of StudioMatch from a JSON string
studio_match_instance = StudioMatch.from_json(json)
# print the JSON string representation of the object
print(StudioMatch.to_json())

# convert the object into a dict
studio_match_dict = studio_match_instance.to_dict()
# create an instance of StudioMatch from a dict
studio_match_from_dict = StudioMatch.from_dict(studio_match_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


