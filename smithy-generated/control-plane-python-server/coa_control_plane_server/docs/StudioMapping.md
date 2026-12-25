# StudioMapping

An R2RML map of a term.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**triples_map** | **str** | TriplesMap IRI. | [optional] 
**table** | **str** | Logical table name (classes). | [optional] 
**column** | **str** | Mapped column (datatype properties). | [optional] 
**parent_triples_map** | **str** | Parent TriplesMap of a join (object properties). | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_mapping import StudioMapping

# TODO update the JSON string below
json = "{}"
# create an instance of StudioMapping from a JSON string
studio_mapping_instance = StudioMapping.from_json(json)
# print the JSON string representation of the object
print(StudioMapping.to_json())

# convert the object into a dict
studio_mapping_dict = studio_mapping_instance.to_dict()
# create an instance of StudioMapping from a dict
studio_mapping_from_dict = StudioMapping.from_dict(studio_mapping_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


