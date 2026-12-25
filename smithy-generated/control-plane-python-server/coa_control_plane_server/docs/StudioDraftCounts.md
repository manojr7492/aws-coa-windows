# StudioDraftCounts

Term counts of the draft.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**classes** | **float** | Classes. | 
**object_properties** | **float** | Object properties. | 
**datatype_properties** | **float** | Datatype properties. | 
**triples_maps** | **float** | R2RML TriplesMaps. | 

## Example

```python
from coa_control_plane_server.models.studio_draft_counts import StudioDraftCounts

# TODO update the JSON string below
json = "{}"
# create an instance of StudioDraftCounts from a JSON string
studio_draft_counts_instance = StudioDraftCounts.from_json(json)
# print the JSON string representation of the object
print(StudioDraftCounts.to_json())

# convert the object into a dict
studio_draft_counts_dict = studio_draft_counts_instance.to_dict()
# create an instance of StudioDraftCounts from a dict
studio_draft_counts_from_dict = StudioDraftCounts.from_dict(studio_draft_counts_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


